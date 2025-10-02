// src/pages/Home.jsx

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import TestimonialCarousel from "../components/TestimonialCarousel";
import CaseCard from "../components/CaseCard";

const Home = () => {
  const { t } = useTranslation();
  const [period, setPeriod] = useState("month");

  // Данные для графика (названия периодов берутся из перевода)
  const demoData = {
    month: [
      { name: t("home.metrics.week1"), value: 120 },
      { name: t("home.metrics.week2"), value: 140 },
      { name: t("home.metrics.week3"), value: 135 },
      { name: t("home.metrics.week4"), value: 160 },
    ],
    halfyear: [
      { name: t("home.metrics.jan"), value: 110 },
      { name: t("home.metrics.feb"), value: 130 },
      { name: t("home.metrics.mar"), value: 125 },
      { name: t("home.metrics.apr"), value: 150 },
      { name: t("home.metrics.may"), value: 170 },
      { name: t("home.metrics.jun"), value: 180 },
    ],
  };

  // Отзывы клиентов
  const testimonials = [
    {
      name: "Иван Петров",
      position: t("home.testimonials.0.position"),
      photo: "https://randomuser.me/api/portraits/men/32.jpg",
      quote: t("home.testimonials.0.quote"),
      caseLink: "/cases/logisticpro",
    },
    {
      name: "Мария Смирнова",
      position: t("home.testimonials.1.position"),
      photo: "https://randomuser.me/api/portraits/women/44.jpg",
      quote: t("home.testimonials.1.quote"),
      caseLink: "/cases/retailx",
    },
    {
      name: "Алексей Иванов",
      position: t("home.testimonials.2.position"),
      photo: "https://randomuser.me/api/portraits/men/65.jpg",
      quote: t("home.testimonials.2.quote"),
      caseLink: "/cases/markethub",
    },
  ];

  // Мини-кейсы
  const miniCases = [
    {
      id: 1,
      title: t("home.miniCases.0.title"),
      subtitle: t("home.miniCases.0.subtitle"),
      imageUrl:
        "https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      industry: t("home.miniCases.0.industry"),
      metrics: {
        growth: t("home.miniCases.0.metrics.growth"),
        timeline: t("home.miniCases.0.metrics.timeline"),
        roi: t("home.miniCases.0.metrics.roi"),
      },
      solution: t("home.miniCases.0.solution"),
    },
    {
      id: 2,
      title: t("home.miniCases.1.title"),
      subtitle: t("home.miniCases.1.subtitle"),
      imageUrl:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      industry: t("home.miniCases.1.industry"),
      metrics: {
        growth: t("home.miniCases.1.metrics.growth"),
        timeline: t("home.miniCases.1.metrics.timeline"),
        roi: t("home.miniCases.1.metrics.roi"),
      },
      solution: t("home.miniCases.1.solution"),
    },
    {
      id: 3,
      title: t("home.miniCases.2.title"),
      subtitle: t("home.miniCases.2.subtitle"),
      imageUrl:
        "https://knk-mebel.ru/wp-content/uploads/2022/07/42a086c8be74e2aff842db53a4864f70-optimized.webp",
      industry: t("home.miniCases.2.industry"),
      metrics: {
        growth: t("home.miniCases.2.metrics.growth"),
        timeline: t("home.miniCases.2.metrics.timeline"),
        roi: t("home.miniCases.2.metrics.roi"),
      },
      solution: t("home.miniCases.2.solution"),
    },
    {
      id: 4,
      title: t("home.miniCases.3.title"),
      subtitle: t("home.miniCases.3.subtitle"),
      imageUrl:
        "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      industry: t("home.miniCases.3.industry"),
      metrics: {
        growth: t("home.miniCases.3.metrics.growth"),
        timeline: t("home.miniCases.3.metrics.timeline"),
        roi: t("home.miniCases.3.metrics.roi"),
      },
      solution: t("home.miniCases.3.solution"),
    },
  ];

  // Список ключей для тарифов
  const plans = [
    { key: "starter" },
    { key: "business" },
    { key: "enterprise" },
  ];

  return (
    <div className="bg-white">
      {/* ===== 1. Hero Section ===== */}
      <div className="relative bg-gradient-to-r from-[#0A74DA] to-[#00CFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl"
            >
              <span className="block">{t("home.hero.line1")}</span>
              <span className="block">{t("home.hero.line2")}</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-3 max-w-md mx-auto text-base text-white sm:text-lg md:mt-5 md:text-xl md:max-w-3xl"
            >
              {t("home.hero.subheading")}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8"
            >
              <div className="rounded-md shadow">
                <Link
                  to="/demo"
                  className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-[#0A74DA] bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                >
                  {t("home.hero.cta")}
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ===== 2. Key Features ===== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            {t("home.features.title")}
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            {t("home.features.subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            {
              icon: "📊",
              title: t("home.features.items.0.title"),
              description: t("home.features.items.0.desc"),
            },
            {
              icon: "⚡",
              title: t("home.features.items.1.title"),
              description: t("home.features.items.1.desc"),
            },
            {
              icon: "🔌",
              title: t("home.features.items.2.title"),
              description: t("home.features.items.2.desc"),
            },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-medium text-gray-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-base text-gray-500">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ===== 3. Testimonials Carousel ===== */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          {t("home.testimonials.title")}
        </h2>
        <TestimonialCarousel testimonials={testimonials} />
      </section>

      {/* ===== 4. Mini Cases ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          {t("home.miniCases.title")}
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {miniCases.slice(0, 3).map((caseData) => (
            <CaseCard key={caseData.id} caseData={caseData} />
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <Link
            to="/cases"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow hover:bg-blue-700 transition"
          >
            {t("home.miniCases.cta")}
          </Link>
        </div>
      </section>

      {/* ===== 5. How It Works ===== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          {t("home.how.title")}
        </h2>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {[
            {
              icon: "📤",
              title: t("home.how.items.0.title"),
              desc: t("home.how.items.0.desc"),
            },
            {
              icon: "🧠",
              title: t("home.how.items.1.title"),
              desc: t("home.how.items.1.desc"),
            },
            {
              icon: "📈",
              title: t("home.how.items.2.title"),
              desc: t("home.how.items.2.desc"),
            },
            {
              icon: "⬇️",
              title: t("home.how.items.3.title"),
              desc: t("home.how.items.3.desc"),
            },
          ].map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center bg-white rounded-2xl shadow-lg p-8 w-full md:w-64 hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="text-5xl mb-4 animate-bounce-slow">
                {step.icon}
              </div>
              <div className="text-lg font-semibold text-gray-900 mb-2">
                {step.title}
              </div>
              <div className="text-gray-500 text-base">{step.desc}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== 6. Key Metrics Dashboard ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          {t("home.metrics.title")}
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {/* Card 1 */}
          <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {t("home.metrics.card1.value")}
            </div>
            <div className="text-gray-700 font-medium mb-2">
              {t("home.metrics.card1.label")}
            </div>
            <div className="text-gray-400 text-sm">
              {t("home.metrics.card1.subtitle")}
            </div>
          </div>
          {/* Card 2 with chart */}
          <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center">
            <div className="text-4xl font-bold text-green-600 mb-2">
              {t("home.metrics.card2.value")}
            </div>
            <div className="text-gray-700 font-medium mb-2">
              {t("home.metrics.card2.label")}
            </div>
            <div className="w-full h-12 mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={demoData[period]}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="text-gray-400 text-sm">
              {t("home.metrics.card2.subtitle")}
            </div>
          </div>
          {/* Card 3 */}
          <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">
              {t("home.metrics.card3.value")}
            </div>
            <div className="text-gray-700 font-medium mb-2">
              {t("home.metrics.card3.label")}
            </div>
            <div className="text-gray-400 text-sm">
              {t("home.metrics.card3.subtitle")}
            </div>
          </div>
        </div>
      </section>

        {/* ===== 7. Demo Video ===== */}
       <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
       {t("home.demoVideo.title")}
      </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
    {/* Контейнер с video */}
    <div className="w-full md:w-2/3 rounded-xl overflow-hidden shadow-lg">
      <div className="relative" style={{ paddingTop: "56.25%" }}>
        {/* Тег <video> с абсолютным позиционированием, чтобы сохранять aspect-ratio 16:9 */}
        <video
          controls
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="public/demo.mp4"   
        >
          Ваш браузер не поддерживает video. 
        </video>
      </div>
    </div>

    {/* Описание + кнопка */}
    <div className="w-full md:w-1/3 flex flex-col items-center md:items-start mt-8 md:mt-0">
      <p className="text-lg text-gray-700 mb-4">
        {t("home.demoVideo.description")}
      </p>
      {/* Если нужно дать пользователю ссылку на скачивание/просмотр отдельно: */}
      <a
        href="/demo.mp4"
        download
        className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow hover:bg-blue-700 transition"
      >
        {t("home.demoVideo.cta")}
      </a>
    </div>
  </div>
</section>


      {/* ===== 8. Pricing Plans ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          {t("home.pricing.title")}
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((planObj, idx) => {
            const baseKey = `home.pricing.plans.${planObj.key}`;
            return (
              <div
                key={planObj.key}
                className={`bg-white rounded-lg shadow-lg p-8 flex flex-col items-center border-2 ${
                  idx === 1 ? "border-blue-600" : "border-gray-100"
                } transition`}
              >
                <div className="text-xl font-semibold text-gray-900 mb-2">
                  {t(`${baseKey}.name`)}
                </div>
                <div
                  className={`text-3xl font-bold mb-4 ${
                    idx === 1 ? "text-blue-600" : "text-gray-800"
                  }`}
                >
                  {t(`${baseKey}.price`)}
                </div>
                <ul className="mb-6 space-y-2 text-gray-700 text-left">
                  {[0, 1, 2, 3, 4].map((i) =>
                    t(`${baseKey}.features.${i}`) ? (
                      <li key={i} className="flex items-center">
                        <span className="text-green-500 mr-2">✔</span>
                        {t(`${baseKey}.features.${i}`)}
                      </li>
                    ) : null
                  )}
                </ul>
                <button
                  className={`px-6 py-2 rounded-lg font-semibold shadow ${
                    idx === 1
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                  } transition`}
                >
                  {t(`${baseKey}.cta`)}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===== 9. FAQ (пока что пустая секция) ===== */}
      <section>{/* … */}</section>

      {/* ===== 10. Наша команда (пустая) ===== */}
      <section>{/* … */}</section>

      {/* ===== 11. CTA с лид-магнитом (пустая) ===== */}
      <section>{/* … */}</section>

      {/* ===== 12. Гео-карта (пустая) ===== */}
      <section>{/* … */}</section>

      {/* ===== 13. Подвал (пустой) ===== */}
      <footer>{/* … */}</footer>
    </div>
  );
};

export default Home;
