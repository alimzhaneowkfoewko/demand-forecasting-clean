import React from 'react';
import { useNavigate } from 'react-router-dom';
import BlogHeader from './BlogHeader';

const page3Posts = [
  {
    id: 31,
    title: 'ML в финансах: борьба с мошенничеством',
    category: 'ML',
    excerpt: 'Как банки используют ML для предотвращения финансовых преступлений',
    date: '2025-05-21',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmKOSVMqt1ytbIZcFeqA8MeP7jV8bmulA8Ng&s',
    content: 'Фрод-мониторинг, скоринг, автоматизация аудита.',
    readTime: 7,
    externalUrl: 'https://habr.com/ru/articles/908424/',
  },
  {
    id: 32,
    title: 'Data Science в спорте',
    category: 'Data Science',
    excerpt: 'Аналитика данных для побед и новых рекордов',
    date: '2025-05-22',
    imageUrl: 'https://media.licdn.com/dms/image/v2/D4D12AQHSyLnGMvfrkQ/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1695708854690?e=2147483647&v=beta&t=YfSAMHIwgpd1aDIIqiI3lYrzpZeM0SX5f6chMfzmr8s',
    content: 'Прогнозирование результатов, анализ тренировок, подбор тактики.',
    readTime: 6,
    externalUrl: 'https://pikabu.ru/story/it_v_sporte_kak_data_science_menyaet_futbol_9414991',
  },
  {
    id: 33,
    title: 'AI для умных городов',
    category: 'AI',
    excerpt: 'Как искусственный интеллект меняет городскую инфраструктуру',
    date: '2025-05-23',
    imageUrl: 'https://www.iotworlds.com/wp-content/uploads/2022/06/iotworlds_smart_city_iot_solutions.jpg',
    content: 'Транспорт, экология, безопасность, умные здания.',
    readTime: 5,
    externalUrl: 'https://www.intelvision.ru/blog/artificial_intelligence',
  },
  {
    id: 34,
    title: 'ML и персонализация e-commerce',
    category: 'ML',
    excerpt: 'Рекомендательные системы и динамическое ценообразование',
    date: '2025-05-24',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjbvzbags3AXlOHxpTItXYuoeMlkvLTEDmhg&s',
    content: 'Как магазины увеличивают продажи с помощью ML.',
    readTime: 6,
    externalUrl: 'https://mindbox.ru/journal/education/ai-v-ecommerce/',
  },
  {
    id: 35,
    title: 'Data Science для экологии',
    category: 'Data Science',
    excerpt: 'Мониторинг окружающей среды и прогнозирование катастроф',
    date: '2025-05-25',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjSOcEeWdcwd-Ve3U5x3ik7qGR4Q6PlOQ6Fw&s',
    content: 'DS для анализа климата, загрязнений, предсказания ЧС.',
    readTime: 5,
    externalUrl: 'https://bigdataschool.ru/blog/iot-big-data-ml-%D0%B3%D0%BE%D1%80%D0%BE%D0%B4-%D1%8D%D0%BA%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%8F.html',
  },
  {
    id: 36,
    title: 'AI и образование: новые горизонты',
    category: 'AI',
    excerpt: 'Персонализированное обучение и автоматизация оценки знаний',
    date: '2025-05-26',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5tuGHVa7smWYIMWe0n1XGWWHu9Ucdh2uGoQ&s',
    content: 'AI-платформы для школ и вузов, анализ прогресса студентов.',
    readTime: 8,
    externalUrl: 'https://roscongress.org/materials/primenenie-tekhnologiy-iskusstvennogo-intellekta-v-obrazovanii/',
  },
];

export default function BlogPage3() {
  const navigate = useNavigate();
  const currentPage = 3;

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
        {page3Posts.map((post, idx) => (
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
