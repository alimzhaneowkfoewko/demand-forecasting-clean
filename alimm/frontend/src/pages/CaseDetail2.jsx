// src/pages/CaseDetail2.jsx

import React from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FaArrowLeft,
  FaCheck,
  FaClock,
  FaChartLine,
  FaMoneyBillWave,
} from "react-icons/fa";

const CaseDetail2 = () => {
  const { t } = useTranslation();
  const { id } = useParams();

  // Данные для кейса "Прогнозирование спроса"
  // (в реальном приложении, вероятно, загружаете с сервера по id)
  const caseStudy = {
    id: 2,
    title: t("case2.case.title"),
    subtitle: t("case2.case.subtitle"),
    imageUrl:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    industry: t("case2.case.industry"),
    client: {
      name: t("case2.client.name"),
      testimonial: {
        text: t("case2.client.testimonial.text"),
        author: t("case2.client.testimonial.author"),
        position: t("case2.client.testimonial.position"),
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      },
    },
    challenge: t("case2.case.challenge"),
    solution: {
      description: t("case2.case.solution.description"),
      technologies: [
        t("case2.case.solution.tech.Python"),
        t("case2.case.solution.tech.TensorFlow"),
        t("case2.case.solution.tech.Pandas"),
        t("case2.case.solution.tech.Sklearn"),
        t("case2.case.solution.tech.PostgreSQL"),
      ],
      architecture: "https://via.placeholder.com/800x400",
      screenshots: [
        "https://via.placeholder.com/400x300",
        "https://via.placeholder.com/400x300",
        "https://via.placeholder.com/400x300",
      ],
    },
    results: {
      metrics: [
        {
          label: t("case2.case.results.metrics.0.label"),
          value: t("case2.case.results.metrics.0.value"),
          icon: FaChartLine,
        },
        {
          label: t("case2.case.results.metrics.1.label"),
          value: t("case2.case.results.metrics.1.value"),
          icon: FaClock,
        },
        {
          label: t("case2.case.results.metrics.2.label"),
          value: t("case2.case.results.metrics.2.value"),
          icon: FaMoneyBillWave,
        },
      ],
      benefits: [
        t("case2.case.results.benefits.0"),
        t("case2.case.results.benefits.1"),
        t("case2.case.results.benefits.2"),
        t("case2.case.results.benefits.3"),
      ],
    },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ===== Баннер ===== */}
      <div className="relative h-96">
        <img
          src={caseStudy.imageUrl}
          alt={caseStudy.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <Link
              to="/cases"
              className="inline-flex items-center text-white mb-4 hover:text-blue-200 transition-colors"
            >
              <FaArrowLeft className="mr-2" />
              {t("case2.backToCases")}
            </Link>
            <h1 className="text-4xl font-bold text-white mb-2">
              {caseStudy.title}
            </h1>
            <p className="text-xl text-gray-200">{caseStudy.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* ===== Основной контент ===== */}
          <div className="lg:col-span-2">
            {/* Проблема */}
            <section className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {t("case2.sections.challenge.title")}
              </h2>
              <div className="prose prose-lg">
                {caseStudy.challenge.split("\n").map(
                  (line, index) =>
                    line.trim() !== "" && <p key={index}>{line}</p>
                )}
              </div>
            </section>

            {/* Решение */}
            <section className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {t("case2.sections.solution.title")}
              </h2>
              <div className="prose prose-lg mb-8">
                {caseStudy.solution.description
                  .split("\n")
                  .map(
                    (line, index) =>
                      line.trim() !== "" && <p key={index}>{line}</p>
                  )}
              </div>

              {/* Технологии */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {t("case2.sections.solution.techTitle")}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.solution.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Результаты */}
            <section className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {t("case2.sections.results.title")}
              </h2>

              {/* Метрики */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {caseStudy.results.metrics.map((metric, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center text-blue-600 mb-2">
                      <metric.icon className="text-3xl" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {metric.value}
                    </div>
                    <div className="text-sm text-gray-500">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Преимущества */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {t("case2.sections.results.benefitsTitle")}
                </h3>
                <ul className="space-y-3">
                  {caseStudy.results.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <FaCheck className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* ===== Сайдбар ===== */}
          <div className="lg:col-span-1">
            <section className="bg-white rounded-2xl shadow-lg p-8 mb-8 sticky top-8">
              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-gray-900">
                  {caseStudy.client.name}
                </h3>
                <p className="text-gray-500">{caseStudy.industry}</p>
              </div>

              {/* Отзыв */}
              <div className="relative">
                <div className="absolute -top-3 -left-3 text-6xl text-blue-200">
                  &quot;
                </div>
                <blockquote className="relative z-10 text-gray-700 italic mb-4">
                  {caseStudy.client.testimonial.text}
                </blockquote>
                <div className="flex items-center">
                  <img
                    src={caseStudy.client.testimonial.avatar}
                    alt={caseStudy.client.testimonial.author}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-medium text-gray-900">
                      {caseStudy.client.testimonial.author}
                    </div>
                    <div className="text-sm text-gray-500">
                      {caseStudy.client.testimonial.position}
                    </div>
                  </div>
                </div>
              </div>

              {/* Кнопка связи */}
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="block w-full text-center py-3 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-xl hover:from-blue-700 hover:to-blue-800 transition-colors duration-300"
                >
                  {t("case2.ctaContact")}
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseDetail2;
