// frontend/src/pages/buildChart.js
import Chart from 'chart.js/auto';
import 'chartjs-adapter-date-fns'; // чтобы Chart.js понимал ISO-строки

/**
 * Рисует линейный график цен (price) с «скрытыми» данными по продажам (sales),
 * которые отображаются только в тултипе.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {string[]} historyDates   — массив ISO-строк (YYYY-MM-DD) для истории, длина N
 * @param {number[]} historyPrices  — массив цен-истории (price), длина N
 * @param {number[]} historySales   — массив продаж-истории (sales), длина N
 * @param {string[]} forecastDates  — массив ISO-строк (YYYY-MM-DD) для прогноза, длина M
 * @param {number[]} forecastPrices — массив цен-прогноза (price), длина M
 * @param {number[]} forecastSales  — массив продаж-прогноза (sales), длина M
 * @param {number[]|null} [lowerCI] — массив нижней границы CI для прогноза цен, длина M, или null
 * @param {number[]|null} [upperCI] — массив верхней границы CI для прогноза цен, длина M, или null
 * @param {Object} labels —
 *   {
 *     title:         string,  // заголовок графика (например "ARIMA")
 *     historyLabel:  string,  // подпись «История» (например "История")
 *     forecastLabel: string,  // подпись «Прогноз» (например "Прогноз")
 *     xAxisLabel:    string,  // подпись оси X (например "Сезоны")
 *     yAxisLabel:    string   // подпись левой оси Y (например "Цена")
 *   }
 * @param {Object} [colors] —
 *   {
 *     historyColor?:   string,   // цвет линии истории цен (по умолчанию 'rgba(54,162,235,1)')
 *     forecastColor?:  string,   // цвет линии прогноза цен (по умолчанию 'rgba(75,192,75,1)')
 *     forecastDash?:   number[]  // стиль пунктирной линии прогноза цен (по умолчанию [])
 *   }
 */
export function buildChart(
  ctx,
  historyDates,
  historyPrices,
  historySales,
  forecastDates,
  forecastPrices,
  forecastSales = [],
  lowerCI,
  upperCI,
  { title, historyLabel, forecastLabel, xAxisLabel, yAxisLabel },
  { historyColor = 'rgba(54,162,235,1)', forecastColor = 'rgba(75,192,75,1)', forecastDash = [] } = {}
) {
  // 1) Если на этом canvas уже существует график — удаляем его
  const existing = Chart.getChart(ctx.canvas);
  if (existing) {
    existing.destroy();
  }

  // 2) Собираем общую ось X (Date) — сначала все даты истории, потом прогноз
  const labels = [
    ...historyDates.map(d => new Date(d)),
    ...forecastDates.map(d => new Date(d))
  ];

  // 3) Данные «цена (price)» для истории: N точек + M null-ов
  const histPriceData = [
    ...historyPrices,
    ...new Array(forecastDates.length).fill(null)
  ];
  //    и «продажи (sales)» для истории: N точек + M null-ов
  const histSalesData = [
    ...historySales,
    ...new Array(forecastDates.length).fill(null)
  ];
//    и «продажи (sales)» для прогноза: N null-ов + M точек
  const fcSalesData = [
    ...new Array(historySales.length).fill(null),
    ...forecastSales
  ];
  // 4) Данные «цена (price)» для прогноза: N null-ов + M точек
  const fcPriceData = [
    ...new Array(historyPrices.length).fill(null),
    ...forecastPrices
  ];

  // 5) Собираем массив datasets (рисуем только две линии ЦЕН: история/прогноз + CI)
  const datasets = [
    // — История (цена)
    {
      label: historyLabel,
      data: histPriceData,
      borderColor: historyColor,
      backgroundColor: historyColor.replace(/1\)$/, '0.2)'),
      fill: false,
      spanGaps: true,
      tension: 0.2,
      pointRadius: 3,
      pointBackgroundColor: historyColor,
      pointBorderWidth: 1,
      pointHoverRadius: 5,
      borderWidth: 2
    },
    // — Прогноз (цена)
    {
      label: forecastLabel,
      data: fcPriceData,
      borderColor: forecastColor,
      backgroundColor: forecastColor.replace(/1\)$/, '0.2)'),
      fill: false,
      spanGaps: true,
      tension: 0.3,
      pointRadius: 0,
      borderDash: forecastDash,
      borderWidth: 2
    }
  ];

  // 6) Если есть lowerCI/upperCI, добавляем «зону доверительного интервала»
  if (Array.isArray(lowerCI) && Array.isArray(upperCI)) {
    const lowerData = [
      ...new Array(historyPrices.length).fill(null),
      ...lowerCI
    ];
    const upperData = [
      ...new Array(historyPrices.length).fill(null),
      ...upperCI
    ];

    // CI верх
    datasets.push({
      label: 'CI верх',
      data: upperData,
      type: 'line',
      borderColor: 'rgba(255,159,64,0.6)',
      backgroundColor: 'rgba(255,159,64,0.2)',
      fill: '+1',
      pointRadius: 0,
      borderWidth: 0
    });
    // CI низ
    datasets.push({
      label: 'CI низ',
      data: lowerData,
      type: 'line',
      borderColor: 'rgba(255,159,64,0.6)',
      backgroundColor: 'rgba(255,159,64,0.2)',
      fill: false,
      pointRadius: 0,
      borderWidth: 0
    });
  }

  // 7) Создаём сам Chart.js
  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        // Заголовок поверх графика
        title: {
          display: true,
          text: title,
          font: {
            size: 18,
            weight: 'bold'
          }
        },
        // Легенда (показываем только «История» и «Прогноз»)
        legend: {
          display: true,
          position: 'top',
          labels: {
            boxWidth: 20,
            padding: 10,
            usePointStyle: true
          }
        },
        // Tooltip: показываем дату + цену + продажи
        tooltip: {
          mode: 'index',
          intersect: false,
          callbacks: {
            // «Заголовок» тултипа: форматируем только дату без времени
            title: items => {
              if (!items.length) return '';
              const rawX = items[0].parsed.x;
              const dateObj = rawX instanceof Date ? rawX : new Date(rawX);
              const monthName = dateObj.toLocaleString('en', { month: 'short' });
              const day = dateObj.getDate();
              const year = dateObj.getFullYear();
              return `${monthName} ${day} ${year}`;
            },
            // «label» тултипа: выводим две строки — Price и Sales
            label: item => {
              const idx = item.dataIndex;      // индекс точки на общей оси X
              const priceValue = item.parsed.y; // текущее значение цены

              // Определяем текст для цены
              const priceLabel = `Price: ${priceValue != null ? priceValue.toLocaleString() : ''}`;

              // Определяем, попадает ли idx в историю или в прогноз:
              let salesValue = null;
              if (idx < historyDates.length) {
                // точка находится в области истории
                salesValue = historySales[idx];
              } else {
                // точка в области прогноза → вычитаем offset
                salesValue = forecastSales[idx - historyDates.length];
              }

              const salesLabel = salesValue != null
                ? `Sales: ${salesValue.toLocaleString()}`
                : '';

              return [priceLabel, salesLabel];
            }
          }
        }
      },
      scales: {
        x: {
          type: 'time',
          time: {
            unit: 'month',
            stepSize: 1,
            displayFormats: {
              month: 'yyyy-MM'
            }
          },
          ticks: {
            source: 'labels' // выводим все месяцы на оси X
          },
          title: {
            display: true,
            text: xAxisLabel,
            font: {
              size: 14,
              weight: '500'
            }
          },
          grid: {
            display: true,
            drawOnChartArea: true,
            color: 'rgba(0,0,0,0.05)'
          }
        },
        y: {
          title: {
            display: true,
            text: yAxisLabel,
            font: {
              size: 14,
              weight: '500'
            }
          },
          grid: {
            display: true,
            drawOnChartArea: true,
            color: 'rgba(0,0,0,0.05)'
          },
          ticks: {
            callback: value => value.toLocaleString() // вывести «950 000» вместо «950000»
          }
        }
      }
    }
  });
}
