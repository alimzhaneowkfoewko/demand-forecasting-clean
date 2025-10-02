// Methodology.jsx

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  FaDatabase,
  FaCogs,
  FaChartLine,
  FaBrain,
  FaGraduationCap,
  FaChartBar,
  FaRocket,
  FaPython,
  FaServer,
  FaCode,
  FaChartPie,
  FaTools,
} from "react-icons/fa";

const Methodology = () => {
  const { t } = useTranslation();
  const [activeStep, setActiveStep] = useState(1);
  const [direction, setDirection] = useState(0);

  const steps = [
    // ========== ШАГ 1: Сбор данных ==========
    {
      id: 1,
      icon: <FaDatabase className="w-8 h-8" />,
      color: "bg-blue-500",
      title: t("method.steps.1.title"),
      description: t("method.steps.1.desc"),
      tooltip: t("method.steps.1.tooltip"),
      details: {
        алгоритмы: {
          title: t("method.steps.1.details.источники.title"),
          items: [
            t("method.steps.1.details.источники.items.0"),
            t("method.steps.1.details.источники.items.1"),
            t("method.steps.1.details.источники.items.2"),
          ],
        },
        критерии: {
          title: t("method.steps.1.details.периодичность.title"),
          items: [
            t("method.steps.1.details.периодичность.items.0"),
            t("method.steps.1.details.периодичность.items.1"),
            t("method.steps.1.details.периодичность.items.2"),
          ],
        },
        параметры: {
          title: t("method.steps.1.details.инструменты.title"),
          items: [
            t("method.steps.1.details.инструменты.items.0"),
            t("method.steps.1.details.инструменты.items.1"),
            t("method.steps.1.details.инструменты.items.2"),
          ],
        },
      },
      tools: [
        { icon: <FaServer className="w-6 h-6" />, name: t("method.steps.1.tools.0") },
        { icon: <FaPython className="w-6 h-6" />, name: t("method.steps.1.tools.1") },
        { icon: <FaCode className="w-6 h-6" />, name: t("method.steps.1.tools.2") },
      ],
    },

    // ========== ШАГ 2: Предобработка ==========
    {
      id: 2,
      icon: <FaCogs className="w-8 h-8" />,
      color: "bg-green-500",
      title: t("method.steps.2.title"),
      description: t("method.steps.2.desc"),
      tooltip: t("method.steps.2.tooltip"),
      details: {
        алгоритмы: {
          title: t("method.steps.2.details.задачи.title"),
          items: [
            t("method.steps.2.details.задачи.items.0"),
            t("method.steps.2.details.задачи.items.1"),
            t("method.steps.2.details.задачи.items.2"),
          ],
        },
        критерии: {
          title: t("method.steps.2.details.агрегация.title"),
          items: [
            t("method.steps.2.details.агрегация.items.0"),
            t("method.steps.2.details.агрегация.items.1"),
            t("method.steps.2.details.агрегация.items.2"),
          ],
        },
        параметры: {
          title: t("method.steps.2.details.методы.title"),
          items: [
            t("method.steps.2.details.методы.items.0"),
            t("method.steps.2.details.методы.items.1"),
            t("method.steps.2.details.методы.items.2"),
          ],
        },
      },
      tools: [
        { icon: <FaTools className="w-6 h-6" />, name: t("method.steps.2.tools.0") },
        { icon: <FaChartLine className="w-6 h-6" />, name: t("method.steps.2.tools.1") },
      ],
    },

    // ========== ШАГ 3: Создание признаков ==========
    {
      id: 3,
      icon: <FaChartLine className="w-8 h-8" />,
      color: "bg-purple-500",
      title: t("method.steps.3.title"),
      description: t("method.steps.3.desc"),
      tooltip: t("method.steps.3.tooltip"),
      details: {
        алгоритмы: {
          title: t("method.steps.3.details.временные.title"),
          items: [
            t("method.steps.3.details.временные.items.0"),
            t("method.steps.3.details.временные.items.1"),
            t("method.steps.3.details.временные.items.2"),
            t("method.steps.3.details.временные.items.3"),
          ],
        },
        критерии: {
          title: t("method.steps.3.details.внешние.title"),
          items: [
            t("method.steps.3.details.внешние.items.0"),
            t("method.steps.3.details.внешние.items.1"),
            t("method.steps.3.details.внешние.items.2"),
          ],
        },
        параметры: {
          title: t("method.steps.3.details.производные.title"),
          items: [
            t("method.steps.3.details.производные.items.0"),
            t("method.steps.3.details.производные.items.1"),
            t("method.steps.3.details.производные.items.2"),
          ],
        },
      },
      tools: [
        { icon: <FaChartPie className="w-6 h-6" />, name: t("method.steps.3.tools.0") },
        { icon: <FaCode className="w-6 h-6" />, name: t("method.steps.3.tools.1") },
      ],
    },

    // ========== ШАГ 4: Выбор модели ==========
    {
      id: 4,
      icon: <FaBrain className="w-8 h-8" />,
      color: "bg-yellow-500",
      title: t("method.steps.4.title"),
      description: t("method.steps.4.desc"),
      tooltip: t("method.steps.4.tooltip"),
      details: {
        алгоритмы: {
          title: t("method.steps.4.details.алгоритмы.title"),
          items: [
            t("method.steps.4.details.алгоритмы.items.0"),
            t("method.steps.4.details.алгоритмы.items.1"),
            t("method.steps.4.details.алгоритмы.items.2"),
            t("method.steps.4.details.алгоритмы.items.3"),
          ],
        },
        критерии: {
          title: t("method.steps.4.details.критерии.title"),
          items: [
            t("method.steps.4.details.критерии.items.0"),
            t("method.steps.4.details.критерии.items.1"),
            t("method.steps.4.details.критерии.items.2"),
          ],
        },
        параметры: {
          title: t("method.steps.4.details.параметры.title"),
          items: [
            t("method.steps.4.details.параметры.items.0"),
            t("method.steps.4.details.параметры.items.1"),
            t("method.steps.4.details.параметры.items.2"),
          ],
        },
      },
      tools: [
        { icon: <FaChartLine className="w-6 h-6" />, name: t("method.steps.4.tools.0") },
        { icon: <FaCode className="w-6 h-6" />, name: t("method.steps.4.tools.1") },
      ],
    },

    // ========== ШАГ 5: Обучение и валидация ==========
    {
      id: 5,
      icon: <FaGraduationCap className="w-8 h-8" />,
      color: "bg-red-500",
      title: t("method.steps.5.title"),
      description: t("method.steps.5.desc"),
      tooltip: t("method.steps.5.tooltip"),
      details: {
        алгоритмы: {
          title: t("method.steps.5.details.процесс.title"),
          items: [
            t("method.steps.5.details.процесс.items.0"),
            t("method.steps.5.details.процесс.items.1"),
            t("method.steps.5.details.процесс.items.2"),
          ],
        },
        критерии: {
          title: t("method.steps.5.details.метрики.title"),
          items: [
            t("method.steps.5.details.метрики.items.0"),
            t("method.steps.5.details.метрики.items.1"),
            t("method.steps.5.details.метрики.items.2"),
          ],
        },
        параметры: {
          title: t("method.steps.5.details.валидация.title"),
          items: [
            t("method.steps.5.details.валидация.items.0"),
            t("method.steps.5.details.валидация.items.1"),
            t("method.steps.5.details.валидация.items.2"),
          ],
        },
      },
      tools: [
        { icon: <FaChartBar className="w-6 h-6" />, name: t("method.steps.5.tools.0") },
        { icon: <FaTools className="w-6 h-6" />, name: t("method.steps.5.tools.1") },
      ],
    },

    // ========== ШАГ 6: Прогнозирование ==========
    {
      id: 6,
      icon: <FaChartBar className="w-8 h-8" />,
      color: "bg-indigo-500",
      title: t("method.steps.6.title"),
      description: t("method.steps.6.desc"),
      tooltip: t("method.steps.6.tooltip"),
      details: {
        алгоритмы: {
          title: t("method.steps.6.details.результат.title"),
          items: [
            t("method.steps.6.details.результат.items.0"),
            t("method.steps.6.details.результат.items.1"),
            t("method.steps.6.details.результат.items.2"),
          ],
        },
        критерии: {
          title: t("method.steps.6.details.отчетность.title"),
          items: [
            t("method.steps.6.details.отчетность.items.0"),
            t("method.steps.6.details.отчетность.items.1"),
            t("method.steps.6.details.отчетность.items.2"),
          ],
        },
        параметры: {
          title: t("method.steps.6.details.визуализация.title"),
          items: [
            t("method.steps.6.details.визуализация.items.0"),
            t("method.steps.6.details.визуализация.items.1"),
            t("method.steps.6.details.визуализация.items.2"),
          ],
        },
      },
      tools: [
        { icon: <FaChartLine className="w-6 h-6" />, name: t("method.steps.6.tools.0") },
        { icon: <FaChartPie className="w-6 h-6" />, name: t("method.steps.6.tools.1") },
      ],
    },

    // ========== ШАГ 7: Внедрение ==========
    {
      id: 7,
      icon: <FaRocket className="w-8 h-8" />,
      color: "bg-pink-500",
      title: t("method.steps.7.title"),
      description: t("method.steps.7.desc"),
      tooltip: t("method.steps.7.tooltip"),
      details: {
        алгоритмы: {
          title: t("method.steps.7.details.интеграция.title"),
          items: [
            t("method.steps.7.details.интеграция.items.0"),
            t("method.steps.7.details.интеграция.items.1"),
            t("method.steps.7.details.интеграция.items.2"),
          ],
        },
        критерии: {
          title: t("method.steps.7.details.мониторинг.title"),
          items: [
            t("method.steps.7.details.мониторинг.items.0"),
            t("method.steps.7.details.мониторинг.items.1"),
            t("method.steps.7.details.мониторинг.items.2"),
          ],
        },
        параметры: {
          title: t("method.steps.7.details.поддержка.title"),
          items: [
            t("method.steps.7.details.поддержка.items.0"),
            t("method.steps.7.details.поддержка.items.1"),
            t("method.steps.7.details.поддержка.items.2"),
          ],
        },
      },
      tools: [
        { icon: <FaServer className="w-6 h-6" />, name: t("method.steps.7.tools.0") },
        { icon: <FaRocket className="w-6 h-6" />, name: t("method.steps.7.tools.1") },
      ],
    },
  ];

  const handleStepChange = (newStep) => {
    setDirection(newStep > activeStep ? 1 : -1);
    setActiveStep(newStep);
  };

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Заголовок */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center text-gray-900 mb-12"
        >
          {t("method.title")}
        </motion.h2>

        {/* Прогресс */}
        <div className="text-center mb-8 text-gray-600">
          {t("method.progress", { current: activeStep, total: steps.length })}
        </div>

        {/* Stepper */}
        <div className="relative mb-12">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200 rounded-full">
            <motion.div
              className="h-full bg-blue-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(activeStep / steps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="flex justify-between relative mt-4">
            {steps.map((step) => (
              <motion.button
                key={step.id}
                onClick={() => handleStepChange(step.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`relative flex flex-col items-center group ${
                  activeStep >= step.id ? "cursor-pointer" : "cursor-pointer opacity-70"
                }`}
              >
                <motion.div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 shadow-lg transition-all duration-300 ${
                    activeStep >= step.id ? step.color : "bg-gray-200"
                  } ${activeStep === step.id ? "ring-4 ring-offset-2 ring-blue-300" : ""}`}
                  animate={{ scale: activeStep === step.id ? 1.2 : 1 }}
                >
                  {step.icon}
                </motion.div>
                <span
                  className={`text-sm font-medium transition-colors duration-300 ${
                    activeStep >= step.id ? "text-gray-900" : "text-gray-500"
                  }`}
                >
                  {step.title}
                </span>
                <div className="absolute bottom-full mb-2 hidden group-hover:block">
                  <div className="bg-gray-900 text-white text-xs rounded py-1 px-2 whitespace-nowrap">
                    {step.tooltip}
                  </div>
                  <div className="w-2 h-2 bg-gray-900 transform rotate-45 translate-x-1/2 translate-y-1/2 mx-auto" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Карточка с контентом активного шага */}
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeStep}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="bg-white rounded-xl shadow-xl p-8 transform hover:scale-[1.01] transition-transform duration-300"
          >
            {/* Шапка карточки */}
            <div className="flex items-center mb-6">
              <motion.div
                className={`w-16 h-16 rounded-full flex items-center justify-center mr-6 ${
                  steps[activeStep - 1].color
                } shadow-lg`}
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {steps[activeStep - 1].icon}
              </motion.div>
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  {steps[activeStep - 1].title}
                </h3>
                <p className="text-lg text-gray-600">
                  {steps[activeStep - 1].description}
                </p>
              </div>
            </div>

            {/* =========== Содержимое details (3 колонки) =========== */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {Object.entries(steps[activeStep - 1].details).map(
                ([sectionKey, sectionObj]) => (
                  <motion.div
                    key={sectionKey}
                    className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h4 className="text-xl font-semibold text-gray-900 mb-4">
                      {sectionObj.title}
                    </h4>
                    <ul className="space-y-2">
                      {sectionObj.items.map((itemText, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2" />
                          {itemText}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )
              )}
            </div>

            {/* =========== Блок "Инструменты" =========== */}
            <div className="border-t pt-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                {t("method.tools")}
              </h4>
              <div className="flex flex-wrap gap-4">
                {steps[activeStep - 1].tools.map((tool, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-center bg-gray-100 rounded-full px-4 py-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="mr-2 text-gray-600">{tool.icon}</span>
                    <span className="text-gray-700">{tool.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Навигационные кнопки */}
        <div className="flex justify-between mt-8">
          <motion.button
            onClick={() => handleStepChange(Math.max(1, activeStep - 1))}
            disabled={activeStep === 1}
            whileHover={{ scale: activeStep === 1 ? 1 : 1.05 }}
            whileTap={{ scale: activeStep === 1 ? 1 : 0.95 }}
            className={`px-6 py-3 rounded-lg ${
              activeStep === 1
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600 text-white"
            } font-medium flex items-center shadow-md`}
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            {t("method.prev")}
          </motion.button>

          <motion.button
            onClick={() => handleStepChange(Math.min(steps.length, activeStep + 1))}
            disabled={activeStep === steps.length}
            whileHover={{ scale: activeStep === steps.length ? 1 : 1.05 }}
            whileTap={{ scale: activeStep === steps.length ? 1 : 0.95 }}
            className={`px-6 py-3 rounded-lg ${
              activeStep === steps.length
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600 text-white"
            } font-medium flex items-center shadow-md`}
          >
            {t("method.next")}
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Methodology;
