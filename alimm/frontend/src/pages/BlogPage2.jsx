import React from 'react';
import { useNavigate } from 'react-router-dom';
import BlogHeader from './BlogHeader';
// Импортируй массив posts из Blog.jsx или вынеси его в отдельный файл
import { posts } from './Blog';

const page2Posts = [
  {
    id: 21,
    title: 'ML в здравоохранении',
    category: 'ML',
    excerpt: 'Как машинное обучение помогает врачам и пациентам',
    date: '2025-05-15',
    imageUrl: 'https://letaibe.media/wp-content/uploads/2023/11/ai_doctor.jpg',
    content: 'Статья о применении ML в медицине: диагностика, прогнозирование, персонализированное лечение.',
    readTime: 7,
    externalUrl: 'https://habr.com/ru/companies/cloud4y/articles/506288/',
  },
  {
    id: 22,
    title: 'Data Science в маркетинге',
    category: 'Data Science',
    excerpt: 'Аналитика данных для роста продаж и удержания клиентов',
    date: '2025-05-16',
    imageUrl: 'https://st.overclockers.ru/legacy/blog/356180/198747_O.jpg',
    content: 'Как DS помогает находить инсайты и строить эффективные кампании.',
    readTime: 6,
    externalUrl: 'https://popsters.ru/blog/post/96',
  },
  {
    id: 23,
    title: 'AI и креативные индустрии',
    category: 'AI',
    excerpt: 'Генерация музыки, картин и текстов с помощью искусственного интеллекта',
    date: '2025-05-17',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr6mmYqVyaqqFC-SvrbId2glsA-De4jNqUSw&s',
    content: 'AI в творчестве: примеры, сервисы, перспективы.',
    readTime: 5,
    externalUrl: 'https://cmd.hse.ru/incomm/news/1008058282.html',
  },
  {
    id: 24,
    title: 'ML для автоматизации HR',
    category: 'ML',
    excerpt: 'Как алгоритмы помогают находить и удерживать таланты',
    date: '2025-05-18',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHLFfTrCtxfThmGmFbFzxcTgLv1RSuAqbZTQ&s',
    content: 'Автоматизация рекрутинга, анализ резюме, прогнозирование увольнений.',
    readTime: 6,
    externalUrl: 'https://vc.ru/hr/1212176-mashinnoe-obuchenie-ml-v-hr-processah',
  },
  {
    id: 25,
    title: 'Data Science для стартапов',
    category: 'Data Science',
    excerpt: 'Как использовать данные для быстрого роста бизнеса',
    date: '2025-05-19',
    imageUrl: 'https://www.simbirsoft.com/upload/iblock/050/tog620aho01w9lc2v2896ovqau4d7oud/pasted_image_0.webp',
    content: 'DS-инструменты для MVP, аналитика пользователей, A/B тесты.',
    readTime: 5,
    externalUrl: 'https://gb.ru/blog/data-science-preimuschestva/',
  },
  {
    id: 26,
    title: 'AI и этика: вызовы будущего',
    category: 'AI',
    excerpt: 'Проблемы прозрачности, ответственности и доверия к ИИ',
    date: '2025-05-20',
    imageUrl: 'https://opensmm.asia/wp-content/uploads/2023/04/image-21.png',
    content: 'Обсуждение этических вопросов и регулирования AI.',
    readTime: 8,
    externalUrl: 'https://habr.com/ru/articles/795365/',
  },
];

export default function BlogPage2() {
  const navigate = useNavigate();
  const currentPage = 2;
  const postsPerPage = 6;

  // Показываем 6 следующих постов
  const paginatedPosts = page2Posts;

  const handlePageClick = (page) => {
    if (page === 1) navigate('/blog');
    if (page === 2) navigate('/blog/page/2');
    if (page === 3) navigate('/blog/page/3');
  };

  return (
    <div className="relative max-w-7xl mx-auto px-2 sm:px-4 py-12 font-sans bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen overflow-x-hidden">
      {/* Декоративные круги на фоне */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40 z-0" />
      <div className="absolute -bottom-32 right-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-30 z-0" />
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-blue-200 rounded-full blur-2xl opacity-20 z-0" style={{transform: 'translate(-50%,-50%)'}} />

      {/* SVG-иллюстрация (лампочка) */}
      <svg className="hidden md:block absolute right-0 top-1/4 w-80 h-80 opacity-20 z-0 pointer-events-none" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="100" rx="100" ry="100" fill="url(#paint0_radial)" />
        <path d="M100 30C120 30 140 50 140 80C140 100 120 120 100 170C80 120 60 100 60 80C60 50 80 30 100 30Z" fill="#3B82F6" fillOpacity="0.5" />
        <rect x="90" y="170" width="20" height="20" rx="6" fill="#3B82F6" fillOpacity="0.7" />
        <defs>
          <radialGradient id="paint0_radial" cx="0" cy="0" r="1" gradientTransform="translate(100 100) scale(100)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60A5FA" stopOpacity="0.3" />
            <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      <BlogHeader />

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-3 transition-all duration-300 relative z-10">
        {paginatedPosts.map((post, idx) => (
          <a
            href={post.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            key={post.id}
            className="group border border-blue-100 rounded-2xl overflow-hidden shadow bg-white hover:shadow-xl transition-all flex flex-col h-[480px] relative
              hover:border-transparent hover:bg-gradient-to-br hover:from-blue-100 hover:to-purple-100
              hover:ring-2 hover:ring-blue-400/40 hover:scale-105 hover:-translate-y-2
              before:absolute before:inset-0 before:rounded-2xl before:pointer-events-none before:opacity-0 hover:before:opacity-100 before:transition-all before:duration-300"
            style={{ aspectRatio: '3/4', animation: `fadeIn .5s ${idx * 0.08 + 0.3}s both` }}
          >
            <div className="relative overflow-hidden rounded-t-2xl h-56 flex items-center justify-center">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-full object-cover"
                style={{ aspectRatio: '3/2' }}
              />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h2 className="text-lg font-semibold mb-2 leading-tight transition-colors duration-200 group-hover:text-blue-700" style={{fontFamily: 'Inter, Roboto, Arial, sans-serif'}}>{post.title}</h2>
              <p className="text-gray-600 mb-3 flex-1" style={{lineHeight: 1.6, fontSize: 18}}>{post.excerpt}</p>
            </div>
          </a>
        ))}
      </div>
      {/* Пагинация */}
      <div className="flex justify-center gap-2 mt-8">
        <button
          onClick={() => handlePageClick(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-2 rounded-full font-medium text-blue-700 bg-gray-100 hover:bg-blue-200 disabled:opacity-40"
        >
          ←
        </button>
        {[1, 2, 3].map(page => (
          <button
            key={page}
            onClick={() => handlePageClick(page)}
            className={`px-4 py-2 rounded-full font-medium ${
              currentPage === page
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-blue-700 hover:bg-blue-200'
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => handlePageClick(currentPage + 1)}
          disabled={currentPage === 3}
          className="px-3 py-2 rounded-full font-medium text-blue-700 bg-gray-100 hover:bg-blue-200 disabled:opacity-40"
        >
          →
        </button>
      </div>
    </div>
  );
}

export function TestImage() {
  return (
    <div>
      <img
        src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80"
        alt="Test"
        style={{ width: 300, height: 200, objectFit: 'cover', border: '2px solid blue' }}
      />
    </div>
  );
}
