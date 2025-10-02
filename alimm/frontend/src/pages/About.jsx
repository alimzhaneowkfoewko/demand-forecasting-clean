import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaRocket, FaBullseye, FaLightbulb, FaHandshake, FaChartLine } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const About = () => {
  const { t } = useTranslation();
  
  const values = [
    {
      title: 'Точность',
      description: 'Максимально точные прогнозы на основе передовых алгоритмов',
      icon: <FaBullseye className="w-8 h-8 text-blue-500" />,
    },
    {
      title: 'Инновации',
      description: 'Постоянное развитие и внедрение новых технологий',
      icon: <FaLightbulb className="w-8 h-8 text-yellow-500" />,
    },
    {
      title: 'Партнёрство',
      description: 'Тесное сотрудничество с клиентами для достижения их целей',
      icon: <FaHandshake className="w-8 h-8 text-green-500" />,
    },
  ];

  const externalArticles = [
    {
      title: "Тренды ML 2024",
      description: "Самые свежие тренды в машинном обучении и аналитике.",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=600&q=80",
      url: "https://habr.com/ru/articles/123456/",
    },
    {
      title: "Как бизнес использует AI",
      description: "Реальные кейсы внедрения искусственного интеллекта.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80",
      url: "https://vc.ru/ai/654321",
    },
    {
      title: "Data Science в финансах",
      description: "Применение DS для анализа финансовых рынков.",
      image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
      url: "https://vc.ru/finance/987654",
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-50 to-white py-16 px-4">
      {/* SVG-волна сверху */}
      <svg className="absolute top-0 left-0 w-full h-32" viewBox="0 0 1440 320">
        <path fill="#3b82f6" fillOpacity="0.1" d="M0,64L48,74.7C96,85,192,107,288,128C384,149,480,171,576,154.7C672,139,768,85,864,80C960,75,1056,117,1152,133.3C1248,149,1344,139,1392,133.3L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
      </svg>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6 text-gray-900">{t('about.title')}</h1>
        <p className="text-xl text-gray-700 mb-12">
          {t('about.desc')}
        </p>

        {/* Преимущества */}
        <div className="grid gap-8 sm:grid-cols-3 mb-16">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 flex flex-col items-center border border-blue-100 hover:shadow-2xl hover:scale-105 transition-all duration-300 card-shine">
            <motion.div className="group">
              <FaRocket className="text-blue-600 text-5xl mb-4 drop-shadow-lg transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-6" />
            </motion.div>
            <h3 className="font-bold text-lg mb-2">{t('about.values.speed.title')}</h3>
            <p className="text-gray-600">{t('about.values.speed.desc')}</p>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 flex flex-col items-center border border-blue-100 hover:shadow-2xl hover:scale-105 transition-all duration-300 card-shine">
            <FaLightbulb className="text-yellow-400 text-4xl mb-4 glow" />
            <h3 className="font-bold text-lg mb-2">{t('about.values.innovation.title')}</h3>
            <p className="text-gray-600">{t('about.values.innovation.desc')}</p>
          </div>
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 flex flex-col items-center border border-blue-100 hover:shadow-2xl hover:scale-105 transition-all duration-300 card-shine">
            <FaChartLine className="text-green-500 text-4xl mb-4" />
            <h3 className="font-bold text-lg mb-2">{t('about.values.growth.title')}</h3>
            <p className="text-gray-600">{t('about.values.growth.desc')}</p>
          </div>
        </div>

        {/* CTA: Обсудить сотрудничество */}
        <motion.div
          style={{
            border: '2px solid',
            borderImage: 'linear-gradient(90deg, #3b82f6, #6366f1) 1',
          }}
          className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-xl py-10 px-6 mt-12 text-center shadow-lg"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
           {t('about.cta.title')}
          </h2>
          <p className="text-blue-100 mb-6">
            {t('about.cta.desc')}
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-full shadow hover:bg-blue-50 transition"
          >
            {t('about.cta.button')}&nbsp;
            <span role="img" aria-label="rocket">🚀</span>
          </Link>
        </motion.div>
      </div>

      {/* Плавающая кнопка "Наверх" */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-50 bg-blue-600 text-white rounded-full shadow-lg p-4 hover:bg-blue-700 transition-all duration-300 animate-bounce"
        aria-label={t('about.up')}
      >
        <svg width="28" height="28" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m0 0-7 7m7-7 7 7"/></svg>
      </button>
    </div>
  );
};

export default About;

