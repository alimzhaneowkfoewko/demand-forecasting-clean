import React from 'react';
import { FaRobot, FaChartLine, FaCalendarAlt, FaPercentage } from 'react-icons/fa';

const ForecastReport = ({ report }) => {
  if (!report) return null;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center space-x-3 mb-4">
        <FaRobot className="text-2xl text-blue-500" />
        <h3 className="text-xl font-semibold text-gray-900">
          Анализ данных и прогноз
        </h3>
      </div>

      <div className="prose prose-blue max-w-none">
        <div className="space-y-4">
          {/* Основные метрики */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 text-blue-700 mb-2">
                <FaChartLine />
                <span className="font-medium">Тренд</span>
              </div>
              <p className="text-sm text-gray-600">{report.trend}</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 text-green-700 mb-2">
                <FaCalendarAlt />
                <span className="font-medium">Сезонность</span>
              </div>
              <p className="text-sm text-gray-600">{report.seasonality}</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 text-purple-700 mb-2">
                <FaPercentage />
                <span className="font-medium">Прогноз роста</span>
              </div>
              <p className="text-sm text-gray-600">{report.growth}</p>
            </div>
          </div>

          {/* Детальный анализ */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Детальный анализ</h4>
            <p className="text-gray-700 whitespace-pre-line">{report.details}</p>
          </div>

          {/* Рекомендации */}
          {report.recommendations && (
            <div className="bg-yellow-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">Рекомендации</h4>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {report.recommendations.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForecastReport; 