// src/pages/Cases.jsx

import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import CaseCard from "../components/CaseCard";
import { FaFilter, FaSearch, FaTimes } from "react-icons/fa";

const Cases = () => {
  const { t } = useTranslation();
  const [activeFilters, setActiveFilters] = useState({
    industry: "all",
    solution: "all",
    size: "all",
    roi: "all",
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);

  // Демо-данные для кейсов
  const cases = [
    {
      id: 1,
      title: t("homeCases.items.0.title"),
      subtitle: t("homeCases.items.0.subtitle"),
      imageUrl:
        "https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      industry: "retail",
      metrics: {
        growth: t("homeCases.items.0.metrics.growth"),
        timeline: t("homeCases.items.0.metrics.timeline"),
        roi: t("homeCases.items.0.metrics.roi"),
      },
      size: "large",
      solution: "ml",
    },
    {
      id: 2,
      title: t("homeCases.items.1.title"),
      subtitle: t("homeCases.items.1.subtitle"),
      imageUrl:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      industry: "retail",
      metrics: {
        growth: t("homeCases.items.1.metrics.growth"),
        timeline: t("homeCases.items.1.metrics.timeline"),
        roi: t("homeCases.items.1.metrics.roi"),
      },
      size: "enterprise",
      solution: "analytics",
    },
    {
      id: 3,
      title: t("homeCases.items.2.title"),
      subtitle: t("homeCases.items.2.subtitle"),
      imageUrl:
        "https://knk-mebel.ru/wp-content/uploads/2022/07/42a086c8be74e2aff842db53a4864f70-optimized.webp",
      industry: "logistics",
      metrics: {
        growth: t("homeCases.items.2.metrics.growth"),
        timeline: t("homeCases.items.2.metrics.timeline"),
        roi: t("homeCases.items.2.metrics.roi"),
      },
      size: "medium",
      solution: "optimization",
    },
    {
      id: 4,
      title: t("homeCases.items.3.title"),
      subtitle: t("homeCases.items.3.subtitle"),
      imageUrl:
        "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      industry: "manufacturing",
      metrics: {
        growth: t("homeCases.items.3.metrics.growth"),
        timeline: t("homeCases.items.3.metrics.timeline"),
        roi: t("homeCases.items.3.metrics.roi"),
      },
      size: "enterprise",
      solution: "iot",
    },
    {
      id: 5,
      title: t("homeCases.items.4.title"),
      subtitle: t("homeCases.items.4.subtitle"),
      imageUrl:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      industry: "finance",
      metrics: {
        growth: t("homeCases.items.4.metrics.growth"),
        timeline: t("homeCases.items.4.metrics.timeline"),
        roi: t("homeCases.items.4.metrics.roi"),
      },
      size: "large",
      solution: "bigdata",
    },
    {
      id: 6,
      title: t("homeCases.items.5.title"),
      subtitle: t("homeCases.items.5.subtitle"),
      imageUrl:
        "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      industry: "energy",
      metrics: {
        growth: t("homeCases.items.5.metrics.growth"),
        timeline: t("homeCases.items.5.metrics.timeline"),
        roi: t("homeCases.items.5.metrics.roi"),
      },
      size: "medium",
      solution: "smartgrid",
    },
  ];

  // Опции фильтров
  const filters = {
    industry: [
      { id: "all", name: t("homeCases.filters.industry.all") },
      { id: "retail", name: t("homeCases.filters.industry.retail") },
      { id: "finance", name: t("homeCases.filters.industry.finance") },
      { id: "manufacturing", name: t("homeCases.filters.industry.manufacturing") },
      { id: "logistics", name: t("homeCases.filters.industry.logistics") },
      { id: "energy", name: t("homeCases.filters.industry.energy") },
    ],
    solution: [
      { id: "all", name: t("homeCases.filters.solution.all") },
      { id: "ml", name: t("homeCases.filters.solution.ml") },
      { id: "analytics", name: t("homeCases.filters.solution.analytics") },
      { id: "optimization", name: t("homeCases.filters.solution.optimization") },
      { id: "iot", name: t("homeCases.filters.solution.iot") },
      { id: "bigdata", name: t("homeCases.filters.solution.bigdata") },
      { id: "smartgrid", name: t("homeCases.filters.solution.smartgrid") },
    ],
    size: [
      { id: "all", name: t("homeCases.filters.size.all") },
      { id: "small", name: t("homeCases.filters.size.small") },
      { id: "medium", name: t("homeCases.filters.size.medium") },
      { id: "enterprise", name: t("homeCases.filters.size.enterprise") },
    ],
    roi: [
      { id: "all", name: t("homeCases.filters.roi.all") },
      { id: "high", name: t("homeCases.filters.roi.high") },
      { id: "medium", name: t("homeCases.filters.roi.medium") },
      { id: "fast", name: t("homeCases.filters.roi.fast") },
    ],
  };

  // Фильтрация по поиску и выбранным фильтрам
  const filteredCases = cases.filter((caseItem) => {
    const lowerTitle = caseItem.title.toLowerCase();
    const lowerSubtitle = caseItem.subtitle.toLowerCase();
    const lowerQuery = searchQuery.toLowerCase();

    const matchesSearch =
      lowerTitle.includes(lowerQuery) || lowerSubtitle.includes(lowerQuery);

    const matchesIndustry =
      activeFilters.industry === "all" ||
      caseItem.industry.toLowerCase() === activeFilters.industry;

    const matchesSolution =
      activeFilters.solution === "all" ||
      caseItem.solution.toLowerCase() === activeFilters.solution;

    const matchesSize =
      activeFilters.size === "all" || caseItem.size === activeFilters.size;

    const matchesRoi =
      activeFilters.roi === "all" ||
      (activeFilters.roi === "high" && parseInt(caseItem.metrics.roi) > 200) ||
      (activeFilters.roi === "medium" &&
        parseInt(caseItem.metrics.roi) >= 100 &&
        parseInt(caseItem.metrics.roi) <= 200) ||
      (activeFilters.roi === "fast" &&
        parseInt(caseItem.metrics.timeline) <= 3);

    return (
      matchesSearch && matchesIndustry && matchesSolution && matchesSize && matchesRoi
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Заголовок секции */}
        <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-16 -mx-4 sm:-mx-6 lg:-mx-8 mb-12 relative overflow-hidden rounded-b-3xl">
          <div className="absolute inset-0 bg-grid-white/10 bg-grid"></div>
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-4">
              {t("homeCases.title")}
            </h1>
            <p className="text-xl text-blue-100">
              {t("homeCases.subtitle")}
            </p>
          </div>
        </div>

        {/* Поиск + Фильтры */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Поле поиска */}
            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder={t("homeCases.searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
            </div>

            {/* Кнопка открытия фильтров (мобильно) */}
            <button
              onClick={() => setIsFilterMenuOpen(!isFilterMenuOpen)}
              className="md:hidden px-4 py-2 bg-white border border-gray-300 rounded-lg flex items-center gap-2"
            >
              <FaFilter />
              {t("homeCases.filterButton")}
            </button>

            {/* Фильтры (десктоп) */}
            <div className="hidden md:flex gap-4">
              {Object.entries(filters).map(([key, options]) => (
                <select
                  key={key}
                  value={activeFilters[key]}
                  onChange={(e) =>
                    setActiveFilters({
                      ...activeFilters,
                      [key]: e.target.value,
                    })
                  }
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {options.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.name}
                    </option>
                  ))}
                </select>
              ))}
            </div>
          </div>

          {/* Фильтры (мобильная менюшка) */}
          {isFilterMenuOpen && (
            <div className="md:hidden mt-4 p-4 bg-white rounded-lg shadow-lg">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium">{t("homeCases.filterTitle")}</h3>
                <button onClick={() => setIsFilterMenuOpen(false)}>
                  <FaTimes />
                </button>
              </div>
              <div className="space-y-4">
                {Object.entries(filters).map(([key, options]) => (
                  <div key={key}>
                    {/* Подписать селект по-русски/казахски */}
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t(`homeCases.filterLabels.${key}`)}
                    </label>
                    <select
                      value={activeFilters[key]}
                      onChange={(e) =>
                        setActiveFilters({
                          ...activeFilters,
                          [key]: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    >
                      {options.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.name}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Сетка с кейсами */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCases.map((caseItem) => (
            <CaseCard key={caseItem.id} caseData={caseItem} />
          ))}
        </div>

        {/* Сообщение, если ничего не найдено */}
        {filteredCases.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl text-gray-600">
              {t("homeCases.noResults")}
            </h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cases;
