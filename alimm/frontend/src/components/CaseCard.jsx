import React from 'react';
import { Link } from 'react-router-dom';
import { FaClock, FaChartLine, FaMoneyBillWave } from 'react-icons/fa';

/**
 * Карточка кейса для страницы «Кейсы»
 * @param {{ caseData: { id: string, title: string, subtitle: string, imageUrl: string, industry: string, metrics: string, solution: string } }} props
 */
const CaseCard = ({ caseData }) => {
  const { id, title, subtitle, imageUrl, industry, metrics, solution } = caseData;

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      {/* Изображение */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
            {industry}
          </span>
        </div>
      </div>

      {/* Контент */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {title}
        </h3>
        <p className="text-gray-600 mb-6">
          {subtitle}
        </p>

        {/* Метрики */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <FaChartLine className="text-blue-600 text-xl" />
            </div>
            <div className="text-sm text-gray-500">
              Результаты
            </div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <FaClock className="text-blue-600 text-xl" />
            </div>
            <div className="text-sm text-gray-500">
              {solution}
            </div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <FaMoneyBillWave className="text-blue-600 text-xl" />
            </div>
            <div className="text-sm text-gray-500">
              Компания
            </div>
          </div>
        </div>

        {/* Кнопка */}
        <Link 
          to={`/cases/${id}`}
          className="block w-full text-center py-3 px-4 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors duration-300"
        >
          Подробнее
        </Link>
      </div>
    </div>
  );
};

export default CaseCard;
