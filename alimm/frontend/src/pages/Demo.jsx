// frontend/src/pages/Demo.jsx
import React, { useState, useEffect, useRef } from 'react';
import Papa from 'papaparse';
import { getCsrfToken } from '../utils/getCsrfToken';
import { buildChart } from './buildChart';
import ForecastForm from '../components/ForecastForm';
import { useTranslation } from 'react-i18next';
import 'chartjs-adapter-date-fns';

const smallModels = ['arima', 'prophet', 'gbm', 'lstm',];

export default function Demo() {
  const { t } = useTranslation();

  // 📊 состояния
  const [csvData, setCsvData]       = useState([]);    // полный массив строк из CSV
  const [columns, setColumns]       = useState([]);    // заголовки CSV
  const [dateCol, setDateCol]       = useState('season'); // колонка с датами (например "season")
  const [valueCol, setValueCol]     = useState('price');  // жёстко работаем с колонкой "price"
  const [periods, setPeriods]       = useState(12);      // прогноз сразу на 12 месяцев
  const [gptData, setGptData]       = useState(null);    // данные от GPT: история + прогноз
  const [othersData, setOthersData] = useState(null);    // данные от классических моделей
  const [isLoading,  setIsLoading]  = useState(false);   // флаг загрузки

  // 🎨 refs для canvas
  const gptRef     = useRef(null);
  const arimaRef   = useRef(null);
  const prophetRef = useRef(null);
  const gbmRef     = useRef(null);
  const lstmRef    = useRef(null);
  const xgbRef     = useRef(null);

  // --- 1️⃣ Парсим CSV ---
  const handleFile = file => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: ({ data, meta, errors }) => {
        if (errors.length) {
          console.error(errors);
          return;
        }
        setCsvData(data);
        setColumns(meta.fields);
      }
    });
  };

  // --- 2️⃣ Генерируем прогнозы ---
  const handleGenerate = async () => {
    if (!csvData.length || !dateCol || !valueCol) return;
    setIsLoading(true);

    try {
      // ===== a) GPT =====
      const gptResp = await fetch('/api/forecast/gpt/', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCsrfToken()
        },
        body: JSON.stringify({
          data:       csvData,
          dateColumn: dateCol,    // обычно "season"
          valueColumn:  valueCol, // "price"
          periods                // теперь 12
        })
      });
      const gptJson   = await gptResp.json();
      // Ожидаем, что бэкенд вернёт как минимум:
      // { forecast: [массив из 12 цен], forecastSales: [массив из 12 продаж] }
      const gptFc     = gptJson.forecast      || [];
      const gptSales  = gptJson.forecastSales || new Array(periods).fill(null);

      // Сбор последних 12 точек «истории»
      const histDatesRaw  = csvData.map(r => r[dateCol]).slice(-12);
      const histPricesRaw = csvData.map(r => parseFloat(r['price'])).slice(-12);
      const histSalesRaw  = csvData.map(r => parseInt(r['sales'], 10)).slice(-12);

      // Генерация ISO-дат для прогноза (12 штук)
      const fcDatesRaw = generateFutureDates(histDatesRaw, periods);

      setGptData({
        histDates:  histDatesRaw,   // ["01-06-2023", …]
        histPrices: histPricesRaw,  // [150000, 140000, …]
        histSales:  histSalesRaw,   // [342, 344, …]
        fcDates:    fcDatesRaw,     // ["2023-07-01", "2023-08-01", …]
        fcPrices:   gptFc,          // [цены-прогноза GPT (12 штук)]
        fcSales:    gptSales        // [продажи-прогноза GPT (12 штук)]
      });

      // ===== b) Классические модели =====
      const modelsResp = await fetch('/api/forecast/models/', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCsrfToken()
        },
        body: JSON.stringify({
          data:       csvData,
          dateColumn: dateCol,
          valueColumn:  valueCol,
          periods
        })
      });
      const modelsJson = await modelsResp.json();
      // Ожидаем, что modelsJson будет иметь структуру, например:
      // {
      //   arima: [12 цен],           arimaSales: [12 продаж],   arimaLower: [...], arimaUpper: [...],
      //   prophet: [12 цен],         prophetSales: [12 продаж],
      //   gbm: [12 цен],             gbmSales: [12 продаж],
      //   lstm: [12 цен],            lstmSales: [12 продаж],
      //   xgboost: [12 цен],         xgboostSales: [12 продаж]
      // }
      setOthersData(modelsJson);

    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Преобразует массив строк "DD-MM-YYYY" → "YYYY-MM-DD",
   * добавляя каждый следующий месяц periodsCount раз.
   */
  function generateFutureDates(historyDates, periodsCount) {
    if (!historyDates.length) return [];

    // Берём последнюю дату вроде "01-06-2023"
    const lastDateStr = historyDates[historyDates.length - 1];
    const [dd, mm, yyyy] = lastDateStr.split('-').map(Number);
    let d = new Date(yyyy, mm - 1, dd);

    const result = [];
    for (let i = 1; i <= periodsCount; i++) {
      d.setMonth(d.getMonth() + 1);
      const day   = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year  = d.getFullYear();
      result.push(`${year}-${month}-${day}`);
    }
    return result;
  }

  // Служебная: "DD-MM-YYYY" → "YYYY-MM-DD"
  function toISO(ddmmyyyy) {
    const [dd, mm, yyyy] = ddmmyyyy.split('-');
    return `${yyyy}-${mm}-${dd}`;
  }

  // --- 3️⃣ Рисуем GPT-график (цена + продажи) ---
  useEffect(() => {
    if (!gptData) return;

    // История: даты → ISO, цены, продажи
    const histDatesISO = gptData.histDates.map(str => toISO(str));
    const histPrices   = gptData.histPrices;
    const histSales    = gptData.histSales;

    // Прогноз: даты (ISO), цены, продажи
    const fcDatesISO   = gptData.fcDates;
    const fcPrices     = gptData.fcPrices;
    const fcSales      = gptData.fcSales;

    const ctx = gptRef.current.getContext('2d');
    buildChart(
      ctx,
      histDatesISO,
      histPrices,
      histSales,    // передаём массив продаж для истории
      fcDatesISO,
      fcPrices,
      fcSales,      // передаём массив продаж для прогноза
      null,
      null,
      {
        title:         t('XGBoost'),
        historyLabel:  t('charts.labels.history'),
        forecastLabel: t('charts.labels.forecast'),
        xAxisLabel:    t('charts.labels.xAxis'),
        yAxisLabel:    t('charts.labels.yAxis')
      }
      // без передачи цветов → по умолчанию синяя/зелёная
    );
  }, [gptData, t]);

  // --- 4️⃣ Рисуем 5 маленьких графиков (цена + продажи, CI только для ARIMA) ---
  useEffect(() => {
    if (!othersData) return;

    // Полная история (все строки CSV)
    const fullDatesRaw   = csvData.map(r => r[dateCol]);       // ["01-06-2023", …]
    const fullPricesRaw  = csvData.map(r => +r['price']);      // [150000, 140000, …]
    const fullSalesRaw   = csvData.map(r => +r['sales']);      // [342, 344, …]

    // Берём последние 12
    const last12DatesRaw  = fullDatesRaw.slice(-12);
    const last12PricesRaw = fullPricesRaw.slice(-12);
    const last12SalesRaw  = fullSalesRaw.slice(-12);

    // Прогнозные даты (ISO) для последних 12 месяцев
    const fcDates12 = generateFutureDates(last12DatesRaw, periods);

    smallModels.forEach(model => {
      const ref = {
        arima:   arimaRef,
        prophet: prophetRef,
        gbm:     gbmRef,
        lstm:    lstmRef,
        xgboost: xgbRef
      }[model];
      const ctx = ref.current.getContext('2d');

      // Прогнозные цены и продажи для этой модели
      const fcPrices = othersData[model]         || [];
      const fcSales  = othersData[model + 'Sales'] || new Array(periods).fill(null);

      // CI только для ARIMA
      let lo = null, hi = null;
      if (model === 'arima') {
        lo = othersData['arimaLower'] || [];
        hi = othersData['arimaUpper'] || [];
      }

      // Исторические «последние 12» в ISO
      const histDatesISO  = last12DatesRaw.map(str => toISO(str));
      const histPrices    = last12PricesRaw;
      const histSales     = last12SalesRaw;
      const fcDatesISO    = fcDates12;

      if (model === 'arima') {
        // ARIMA: история — оранжевая, прогноз — красный пунктир
        buildChart(
          ctx,
          histDatesISO,
          histPrices,
          histSales,
          fcDatesISO,
          fcPrices,
          fcSales,
          lo,
          hi,
          {
            title:         t('charts.models.arima'),
            historyLabel:  t('charts.labels.history'),
            forecastLabel: t('charts.models.arima'),
            xAxisLabel:    t('charts.labels.xAxis'),
            yAxisLabel:    t('charts.labels.yAxis')
          },
          {
            historyColor:  'orange',
            forecastColor: 'red',
            forecastDash:  [5, 5]
          }
        );
      } else {
        // Остальные: синяя/зелёная
        buildChart(
          ctx,
          histDatesISO,
          histPrices,
          histSales,
          fcDatesISO,
          fcPrices,
          fcSales,
          lo,
          hi,
          {
            title:         t(`charts.models.${model}`),
            historyLabel:  t('charts.labels.history'),
            forecastLabel: t(`charts.models.${model}`),
            xAxisLabel:    t('charts.labels.xAxis'),
            yAxisLabel:    t('charts.labels.yAxis')
          }
        );
      }
    });
  }, [othersData, csvData, dateCol, periods, t]);

  // --- Обработчик формы ---
  const handleFormSubmit = formData => {
    setDateCol(formData.dateColumn);
    setValueCol('price');                 // всегда работаем с "price"
    setPeriods(formData.forecastPeriods); // пользователь может изменить с 12 на любое 1–60
    handleGenerate();
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-8">
      <header className="text-center space-y-2">
        <h2 className="text-4xl font-extrabold">{t('demo.title')}</h2>
        <p className="text-gray-500">{t('demo.subtitle')}</p>
      </header>

      {/* 1️⃣ Загрузка CSV */}
      <section className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">{t('demo.step1.title')}</h2>
        <p className="text-gray-400 mb-6">{t('upload.drop')}</p>
        <label
          htmlFor="file"
          className="group relative flex h-48 w-full cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 transition-colors hover:border-blue-400 hover:bg-blue-50"
        >
          <div className="text-center">
            <svg
              className="mx-auto mb-2 h-8 w-8 text-gray-300 group-hover:text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M12 12v8m0-8l-3 3m3-3l3 3M16 5l-4-4-4 4"
              />
            </svg>
            <span className="block text-gray-500 group-hover:text-blue-600">
              {columns.length ? t('upload.replace') : t('upload.drop')}
            </span>
          </div>
          <input
            id="file"
            type="file"
            accept=".csv"
            className="hidden"
            onChange={e => handleFile(e.target.files[0])}
          />
        </label>
        {columns.length > 0 && (
          <p className="mt-4 text-sm text-gray-600">
            {t('upload.selected', { name: 'sales_data.csv', count: columns.length })}
          </p>
        )}
      </section>

      {/* 2️⃣ Параметры */}
      {columns.length > 0 && (
        <ForecastForm
          columns={columns}
          onSubmit={handleFormSubmit}
          isLoading={isLoading}
          hideValueSelect={true} 
          // Скрываем выбор колонки valueColumn, так как всегда "price"
        />
      )}

      {/* 3️⃣ GPT-график (цена+продажи) */}
      {gptData && (
        <section className="bg-white rounded-lg shadow p-6 mt-6">
          <h2 className="text-2xl mb-4">{t('form.generate')}</h2>
          <div style={{ position: 'relative', height: '350px' }}>
            <canvas ref={gptRef} />
          </div>
        </section>
      )}

      {/* 4️⃣ Сетка из 5 маленьких графиков */}
      {othersData && (
        <section className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-6">
          {smallModels.map(m => (
            <div key={m} className="bg-white rounded-lg shadow p-4">
              <h3 className="text-lg font-semibold mb-2">
                {t(`charts.models.${m}`)}
              </h3>
              <div style={{ position: 'relative', height: '300px' }}>
                <canvas
                  ref={({
                    arima:   arimaRef,
                    prophet: prophetRef,
                    gbm:     gbmRef,
                    lstm:    lstmRef,
                    xgboost: xgbRef
                  })[m]}
                />
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
