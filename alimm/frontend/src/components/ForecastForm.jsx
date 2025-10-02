import React from 'react';
import { useTranslation } from 'react-i18next';

const ForecastForm = ({ columns, onSubmit, isLoading }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = React.useState({
    dateColumn: '',
    valueColumn: '',
    forecastPeriods: 12
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 2️⃣ Настройте параметры */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="…">{t('demo.step2.title')}</h2>
      <p className="…">{t('demo.step2.subtitle')}</p>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="dateColumn" className="block text-sm font-medium text-gray-700 mb-1">
              {t('form.dateCol')}
            </label>
            <select
              id="dateColumn"
              name="dateColumn"
              value={formData.dateColumn}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">{t('form.selectDateCol')}</option>
              {columns.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="valueColumn" className="block text-sm font-medium text-gray-700 mb-1">
              {t('form.valueCol')}
            </label>
            <select
              id="valueColumn"
              name="valueColumn"
              value={formData.valueColumn}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">{t('form.selectValueCol')}</option>
              {columns.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="forecastPeriods" className="block text-sm font-medium text-gray-700 mb-1">
              {t('form.periods')}
            </label>
            <select
              id="forecastPeriods"
              name="forecastPeriods"
              value={formData.forecastPeriods}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {[3,6,12,24].map(n => <option key={n} value={n}>{t('form.months', { count: n })}</option>
              )}
            </select>
          </div>
        </div>
      </div>

      {/* кнопка */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition"
      >
        {isLoading ? t('form.loading') : t('form.generate')}
      </button>
    </form>
  );
};

export default ForecastForm;
