// src/pages/Blog.jsx

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const authors = [
  { name: "Али", avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Бота", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "Кайрат", avatar: "https://randomuser.me/api/portraits/men/45.jpg" },
  { name: "Жанна", avatar: "https://randomuser.me/api/portraits/women/65.jpg" },
];

const featuredPosts = [
  {
    id: 1,
    title: "AI в прогнозировании",
    category: "AI",
    excerpt: "Как искусственный интеллект меняет подход к прогнозированию",
    date: "2025-05-11",
    imageUrl:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80",
    content:
      "Полный текст статьи про AI в прогнозировании. Здесь можно расписать детали, примеры, кейсы и т.д.",
    author: authors[0],
    readTime: 5,
    externalUrl:
      "https://engage-ai.co/ru/%D0%B1%D0%B8%D0%B7%D0%BD%D0%B5%D1%81-%D0%BD%D0%B0-%D0%B8%D1%81%D0%BA%D1%83%D1%81%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D0%BE%D0%BC-%D0%B8%D0%BD%D1%82%D0%B5%D0%BB%D0%BB%D0%B5%D0%BA%D1%82%D0%B5/",
  },
  {
    id: 2,
    title: "Тренды ML 2025",
    category: "ML",
    excerpt: "Основные тренды в машинном обучении в 2024 году",
    date: "2025-05-10",
    imageUrl:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=600&q=80",
    content:
      "Полный текст статьи про тренды ML 2025. Новые подходы, алгоритмы, популярные библиотеки.",
    author: authors[1],
    readTime: 4,
    externalUrl: "https://habr.com/ru/articles/873300/",
  },
  {
    id: 3,
    title: "Оптимизация с ML",
    category: "ML",
    excerpt: "Применение машинного обучения для оптимизации бизнес-процессов",
    date: "2025-05-09",
    imageUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    content:
      "Полный текст статьи про оптимизацию с помощью ML. Как бизнес экономит ресурсы.",
    author: authors[2],
    readTime: 6,
    externalUrl:
      "https://education.yandex.ru/handbook/ml/article/optimizaciya-v-ml",
  },
  {
    id: 13,
    title: "Нейросети в образовании",
    category: "AI",
    excerpt: "Как нейросети меняют подход к обучению",
    date: "2025-05-12",
    imageUrl:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80",
    content: "Полный текст статьи про нейросети в образовании.",
    author: authors[3],
    readTime: 5,
    externalUrl:
      "https://media.foxford.ru/articles/neyroseti-v-obrazovanii",
  },
  {
    id: 14,
    title: "Data Science в финансах",
    category: "DataScience",
    excerpt: "Применение DS для анализа финансовых рынков",
    date: "2025-05-13",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSAa3ffTQPfvHnAvjO9QJ9sMnI4DpF0Yi1dg&s",
    content: "Полный текст статьи про Data Science в финансах.",
    author: authors[1],
    readTime: 7,
    externalUrl:
      "https://blog.sf.education/it-kak-data-science-primenyaetsya-v-finansah/",
  },
  {
    id: 15,
    title: "ML и автоматизация",
    category: "ML",
    excerpt: "Как машинное обучение помогает автоматизировать процессы",
    date: "2025-05-14",
    imageUrl:
      "https://media.springernature.com/full/springer-static/image/art%3A10.1038%2Fs41591-020-01197-2/MediaObjects/41591_2020_1197_Figa_HTML.png",
    content: "Полный текст статьи про ML и автоматизацию.",
    author: authors[2],
    readTime: 6,
    externalUrl: "https://habr.com/ru/articles/559130/",
  },
];

const otherPosts = [
  {
    id: 4,
    title: "Data Science для бизнеса",
    category: "DataScience",
    excerpt: "Как Data Science помогает принимать решения",
    date: "2025-05-08",
    imageUrl:
      "https://optimalgroup.ru/upload/iblock/558/dpev8yyg6vqtksyy7dhi2x1gs0l3m5ci.png",
    content:
      "Полный текст статьи про Data Science для бизнеса. Примеры успешных внедрений.",
    author: authors[3],
    readTime: 7,
    externalUrl: "https://cloud.ru/blog/data-science",
  },
  {
    id: 5,
    title: "Будущее искусственного интеллекта",
    category: "AI",
    excerpt: "AI и его влияние на разные сферы жизни",
    date: "2025-05-07",
    imageUrl:
      "https://cdn.securitylab.ru/upload/medialibrary/b09/lnwb91djesjj3v5tcow608jfwcniujyq.png",
    content: "Полный текст статьи про будущее AI. Как изменится мир.",
    author: authors[0],
    readTime: 5,
    externalUrl:
      "https://trends.rbc.ru/trends/futurology/64ae65039a79475415aed9b1",
  },
  {
    id: 6,
    title: "Машинное обучение для всех",
    category: "ML",
    excerpt: "Почему ML становится доступнее",
    date: "2025-05-06",
    imageUrl:
      "https://www.stex.kz/cms/uploads/images/mashinnoe_obuchenie.jpg",
    content:
      "Полный текст статьи про доступность ML. Бесплатные курсы, онлайн-обучение.",
    author: authors[1],
    readTime: 3,
    externalUrl:
      "https://trends.rbc.ru/trends/industry/60c85c599a7947f5776ad409",
  },
  {
    id: 7,
    title: "Big Data: основы и тренды",
    category: "DataScience",
    excerpt: "Что такое Big Data и как она меняет бизнес",
    date: "2025-05-05",
    imageUrl:
      "https://advertisingforum.ru/wp-content/uploads/2024/10/primenenie-bolshih-dannyh.jpg",
    content:
      "Полный текст статьи про Big Data. Основные тренды и кейсы.",
    author: authors[2],
    readTime: 8,
    externalUrl:
      "https://trends.rbc.ru/trends/innovation/5d6c020b9a7947a740fea65c",
  },
  {
    id: 8,
    title: "Python для анализа данных",
    category: "DataScience",
    excerpt: "Почему Python — главный язык для аналитиков",
    date: "2025-05-04",
    imageUrl: "https://www.hocktraining.com/home/getpicturethumbnail/666",
    content: "Полный текст статьи про Python для анализа данных.",
    author: authors[3],
    readTime: 4,
    externalUrl:
      "https://itproger.com/news/python-i-data-analytics-chto-nuzhno-znat-i-primer-proekta",
  },
  {
    id: 9,
    title: "AI в медицине",
    category: "AI",
    excerpt: "Как искусственный интеллект помогает врачам",
    date: "2025-05-03",
    imageUrl:
      "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=600&q=80",
    content: "Полный текст статьи про AI в медицине.",
    author: authors[0],
    readTime: 6,
    externalUrl:
      "https://md.school/blog/iskusstvennyj-intellekt-v-medicine",
  },
  {
    id: 10,
    title: "ML для начинающих",
    category: "ML",
    excerpt: "С чего начать изучение машинного обучения",
    date: "2025-05-02",
    imageUrl:
      "https://media.springernature.com/full/springer-static/image/art%3A10.1038%2Fs41591-020-01197-2/MediaObjects/41591_2020_1197_Figa_HTML.png",
    content: "Полный текст статьи про старт в ML.",
    author: authors[1],
    readTime: 5,
    externalUrl: "https://habr.com/ru/articles/774844/",
  },
  {
    id: 11,
    title: "Data Science vs Business Intelligence",
    category: "DataScience",
    excerpt: "В чём разница между DS и BI?",
    date: "2025-05-01",
    imageUrl:
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
    content: "Полный текст статьи про различия DS и BI.",
    author: authors[2],
    readTime: 7,
    externalUrl:
      "https://www.geeksforgeeks.org/difference-between-data-science-and-business-intelligence/",
  },
  {
    id: 12,
    title: "Будущее Data Science",
    category: "DataScience",
    excerpt: "Какие перспективы у профессии DS?",
    date: "2025-04-30",
    imageUrl:
      "https://miro.medium.com/v2/resize:fit:1200/0*iamIJOAFNtw9P9XP.jpg",
    content: "Полный текст статьи про будущее Data Science.",
    author: authors[3],
    readTime: 6,
    externalUrl:
      "https://habr.com/ru/companies/yandex_praktikum/articles/820677/",
  },
];

export const posts = [...featuredPosts, ...otherPosts];

export default function Blog() {
  const { t } = useTranslation();

  const allCategories = [
    "Все",
    ...Array.from(new Set(posts.map((p) => p.category))),
  ].map((cat) => ({
    id: cat,
    labelKey: `blog.categories.${cat}`, // ключ в переводе
  }));

  const [activeCategory, setActiveCategory] = useState("Все");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  // Показать кнопку 'Вверх' при скролле
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Фильтрация постов
  const filteredFeatured =
    activeCategory === "Все"
      ? featuredPosts
      : featuredPosts.filter((p) => p.category === activeCategory);
  const filteredOther =
    activeCategory === "Все"
      ? otherPosts
      : otherPosts.filter((p) => p.category === activeCategory);

  const allFilteredPosts = [...filteredFeatured, ...filteredOther];
  const totalPages = Math.ceil(allFilteredPosts.length / postsPerPage);

  const paginatedPosts = allFilteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  // При клике на пагинацию: если страница 2 или 3 — редирект на другой URL
  const handlePageClick = (page) => {
    if (page === 2) {
      window.location.href = "/blog/page/2";
      return;
    }
    if (page === 3) {
      window.location.href = "/blog/page/3";
      return;
    }
    setCurrentPage(page);
  };

  return (
    <div className="relative max-w-7xl mx-auto px-2 sm:px-4 py-12 font-sans bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen overflow-x-hidden">
      {/* Декоративные круги на фоне */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40 z-0" />
      <div className="absolute -bottom-32 right-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-30 z-0" />
      <div
        className="absolute top-1/2 left-1/2 w-72 h-72 bg-blue-200 rounded-full blur-2xl opacity-20 z-0"
        style={{ transform: "translate(-50%,-50%)" }}
      />

      {/* SVG-иллюстрация (лампочка) */}
      <svg
        className="hidden md:block absolute right-0 top-1/4 w-80 h-80 opacity-20 z-0 pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="100" cy="100" rx="100" ry="100" fill="url(#paint0_radial)" />
        <path
          d="M100 30C120 30 140 50 140 80C140 100 120 120 100 170C80 120 60 100 60 80C60 50 80 30 100 30Z"
          fill="#3B82F6"
          fillOpacity="0.5"
        />
        <rect x="90" y="170" width="20" height="20" rx="6" fill="#3B82F6" fillOpacity="0.7" />
        <defs>
          <radialGradient
            id="paint0_radial"
            cx="0"
            cy="0"
            r="1"
            gradientTransform="translate(100 100) scale(100)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#60A5FA" stopOpacity="0.3" />
            <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      <header className="relative overflow-hidden bg-gradient-to-r from-blue-100 to-blue-300 shadow-lg rounded-lg px-6 py-16 mb-12">
        {/* Мягкая волна внизу */}
        <svg
          className="absolute bottom-0 left-0 w-full h-12 text-white"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path d="M0 0c150 100 350 100 600 0s450-100 600 0v120H0z" fill="currentColor" />
        </svg>
        <div className="relative text-center max-w-2xl mx-auto">
          {/* Заголовок */}
          <h1
            className="text-5xl font-extrabold text-gray-900 mb-4"
            style={{
              fontFamily: "Poppins, Inter, Montserrat, sans-serif",
              fontWeight: 800,
              letterSpacing: "-0.5px",
              lineHeight: 1.2,
            }}
          >
            {t("blog.header.title")}
          </h1>
          {/* Подзаголовок */}
          <p
            className="text-xl mb-6"
            style={{
              fontFamily: "Inter, Poppins, Montserrat, sans-serif",
              fontWeight: 500,
              letterSpacing: "0.25px",
              color: "rgba(33,100,200,0.85)",
              lineHeight: 1.4,
            }}
          >
            {t("blog.header.subtitle")}
          </p>
          {/* Анимированная линия */}
          <div
            className="mx-auto mb-8 h-1 w-32 bg-blue-500 rounded-full transform scale-x-0 animate-scaleX origin-left"
            style={{ animationDuration: "400ms", animationDelay: "150ms" }}
          />
        </div>
        <style>{`
          @keyframes scaleX { to { transform: scaleX(1); } }
          .animate-scaleX { animation: scaleX 0.4s ease-out 0.15s forwards; }
        `}</style>
      </header>

      {/* Фильтры по категориям */}
      <div className="flex flex-wrap gap-3 justify-center mb-10 relative z-10">
        {allCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setActiveCategory(cat.id);
              setCurrentPage(1);
            }}
            className={`px-5 py-2 rounded-full border transition-all duration-200 font-medium shadow-sm
              ${
                activeCategory === cat.id
                  ? "bg-blue-600 text-white border-blue-600 scale-105 shadow-lg"
                  : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-blue-100 hover:text-blue-700"
              }`}
          >
            {t(cat.labelKey)}
          </button>
        ))}
      </div>

      {/* Карусель/Избранные */}
      <div className="flex gap-6 overflow-x-auto mb-12 pb-2 hide-scrollbar transition-all duration-300 relative z-10">
        {filteredFeatured.length === 0 && (
          <div className="text-gray-400 italic p-8">
            {t("blog.messages.noFeatured")}
          </div>
        )}
        {paginatedPosts.map((post, idx) => (
          <a
            href={post.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            key={post.id}
            className={`group min-w-[320px] max-w-xs border border-blue-100 rounded-2xl shadow-xl bg-white hover:shadow-2xl transition-all flex-shrink-0 flex flex-col h-[480px] relative
              hover:border-transparent hover:bg-gradient-to-br hover:from-blue-100 hover:to-purple-100
              hover:ring-2 hover:ring-blue-400/40 hover:scale-105 hover:-translate-y-2
              before:absolute before:inset-0 before:rounded-2xl before:pointer-events-none before:opacity-0 hover:before:opacity-100 before:transition-all before:duration-300
            `}
            style={{ aspectRatio: "3/4", animation: `fadeIn .5s ${idx * 0.08}s both` }}
          >
            <div className="relative overflow-hidden rounded-t-2xl h-56 flex items-center justify-center">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                style={{ aspectRatio: "3/2" }}
              />
              {/* overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-blue-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
              {/* shine effect */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="absolute -left-1/3 top-0 w-1/2 h-full bg-gradient-to-r from-white/60 to-transparent rotate-12 blur-lg animate-shine" />
              </div>
              <button
                className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 group-hover:scale-110 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg transition-all duration-300"
                style={{ boxShadow: "0 4px 24px 0 rgba(37, 99, 235, 0.15)" }}
                tabIndex={-1}
                type="button"
                aria-hidden="true"
              >
                {t("blog.buttons.readMore")}
              </button>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h2
                className="text-lg font-bold mb-2 leading-tight transition-colors duration-200 group-hover:text-blue-700"
                style={{
                  fontFamily: "Inter, Roboto, Arial, sans-serif",
                }}
              >
                {post.title}
              </h2>
              <p
                className="text-gray-600 mb-3 flex-1"
                style={{ lineHeight: 1.6, fontSize: 18 }}
              >
                {post.excerpt}
              </p>
              <div className="flex items-center gap-2 mb-2">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-8 h-8 rounded-full border"
                />
                <span className="text-sm text-gray-700 font-medium">
                  {post.author.name}
                </span>
                <span className="text-xs text-gray-400 ml-2">
                  • {post.readTime} {t("blog.labels.min")}
                </span>
              </div>
              <div className="text-sm text-gray-500">{post.date}</div>
              <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                {t("blog.labels.featured")}
              </span>
            </div>
          </a>
        ))}
      </div>

      {/* Сетка обычных */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 transition-all duration-300 relative z-10">
        {filteredOther.length === 0 && (
          <div className="text-gray-400 italic p-8 col-span-2">
            {t("blog.messages.noPosts")}
          </div>
        )}
        {filteredOther.map((post, idx) => (
          <a
            href={post.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            key={post.id}
            className={`group border border-blue-100 rounded-2xl overflow-hidden shadow bg-white hover:shadow-xl transition-all flex flex-col h-[480px] relative
              hover:border-transparent hover:bg-gradient-to-br hover:from-blue-100 hover:to-purple-100
              hover:ring-2 hover:ring-blue-400/40 hover:scale-105 hover:-translate-y-2
              before:absolute before:inset-0 before:rounded-2xl before:pointer-events-none before:opacity-0 hover:before:opacity-100 before:transition-all before:duration-300
            `}
            style={{ aspectRatio: "3/4", animation: `fadeIn .5s ${idx * 0.08 + 0.3}s both` }}
          >
            <div className="relative overflow-hidden h-56 flex items-center justify-center">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                style={{ aspectRatio: "3/2" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-blue-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="absolute -left-1/3 top-0 w-1/2 h-full bg-gradient-to-r from-white/60 to-transparent rotate-12 blur-lg animate-shine" />
              </div>
              <button
                className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 group-hover:scale-110 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg transition-all duration-300"
                style={{ boxShadow: "0 4px 24px 0 rgba(37, 99, 235, 0.15)" }}
                tabIndex={-1}
                type="button"
                aria-hidden="true"
              >
                {t("blog.buttons.readMore")}
              </button>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h2
                className="text-lg font-semibold mb-2 leading-tight transition-colors duration-200 group-hover:text-blue-700"
                style={{
                  fontFamily: "Inter, Roboto, Arial, sans-serif",
                }}
              >
                {post.title}
              </h2>
              <p
                className="text-gray-600 mb-3 flex-1"
                style={{ lineHeight: 1.6, fontSize: 18 }}
              >
                {post.excerpt}
              </p>
              <div className="flex items-center gap-2 mb-2">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-8 h-8 rounded-full border"
                />
                <span className="text-sm text-gray-700 font-medium">
                  {post.author.name}
                </span>
                <span className="text-xs text-gray-400 ml-2">
                  • {post.readTime} {t("blog.labels.min")}
                </span>
              </div>
              <div className="text-sm text-gray-500">{post.date}</div>
            </div>
          </a>
        ))}
      </div>

      {/* Кнопка "Вверх" */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-50 bg-blue-600 text-white rounded-full shadow-lg p-4 hover:bg-blue-700 transition-all duration-300 animate-bounce"
          style={{ boxShadow: "0 4px 24px 0 rgba(37, 99, 235, 0.15)" }}
          aria-label={t("blog.buttons.scrollTop")}
        >
          <svg
            width="28"
            height="28"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 19V5m0 0-7 7m7-7 7 7"
            />
          </svg>
        </button>
      )}

      {/* Fade-in анимация */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: none; }
        }
        .animate-shine {
          animation: shine-move 1.2s linear infinite;
        }
        @keyframes shine-move {
          0% { left: -40%; }
          100% { left: 120%; }
        }
      `}</style>

      {/* Пагинация */}
      <div className="flex justify-center gap-2 mt-8 relative z-10">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => handlePageClick(i + 1)}
            className={`px-4 py-2 rounded-full font-medium ${
              currentPage === i + 1
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-blue-700 hover:bg-blue-200"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
