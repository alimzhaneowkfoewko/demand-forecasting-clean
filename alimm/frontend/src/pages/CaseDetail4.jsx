// src/pages/CaseDetail4.jsx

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

const CaseDetail4 = () => {
  const { t } = useTranslation();
  const { id } = useParams();

  // Данные для кейса "Управление производством"
  const caseStudy = {
    id: 4,
    title: t("case4.case.title"),
    subtitle: t("case4.case.subtitle"),
    imageUrl:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    industry: t("case4.case.industry"),
    client: {
      name: t("case4.client.name"),
      testimonial: {
        text: t("case4.client.testimonial.text"),
        author: t("case4.client.testimonial.author"),
        position: t("case4.client.testimonial.position"),
        avatar: "https://randomuser.me/api/portraits/men/55.jpg",
      },
    },
    challenge: t("case4.case.challenge"),
    solution: {
      description: t("case4.case.solution.description"),
      technologies: [
        t("case4.case.solution.tech.Python"),
        t("case4.case.solution.tech.Node"),
        t("case4.case.solution.tech.MQTT"),
        t("case4.case.solution.tech.InfluxDB"),
        t("case4.case.solution.tech.Grafana"),
        t("case4.case.solution.tech.TensorFlow"),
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
          label: t("case4.case.results.metrics.0.label"),
          value: t("case4.case.results.metrics.0.value"),
          icon: FaChartLine,
        },
        {
          label: t("case4.case.results.metrics.1.label"),
          value: t("case4.case.results.metrics.1.value"),
          icon: FaClock,
        },
        {
          label: t("case4.case.results.metrics.2.label"),
          value: t("case4.case.results.metrics.2.value"),
          icon: FaMoneyBillWave,
        },
      ],
      benefits: [
        t("case4.case.results.benefits.0"),
        t("case4.case.results.benefits.1"),
        t("case4.case.results.benefits.2"),
        t("case4.case.results.benefits.3"),
      ],
    },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Баннер */}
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
              {t("case4.backToCases")}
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
          {/* Основной контент */}
          <div className="lg:col-span-2">
            {/* Проблема */}
            <section className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {t("case4.sections.challenge.title")}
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
                {t("case4.sections.solution.title")}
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
                  {t("case4.sections.solution.techTitle")}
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
                {t("case4.sections.results.title")}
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
                    <div className="text-sm text-gray-500">{metric.label}</div>
                  </div>
                ))}
              </div>

              {/* Преимущества */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {t("case4.sections.results.benefitsTitle")}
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

          {/* Сайдбар */}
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
                  {t("case4.ctaContact")}
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseDetail4;
