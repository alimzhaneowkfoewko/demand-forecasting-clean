import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { posts } from './Blog';
import { motion } from 'framer-motion';

export default function BlogPost() {
  const { id } = useParams();
  const post = posts.find(p => String(p.id) === String(id));
  const [readingProgress, setReadingProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const updateReadingProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setReadingProgress(progress);
    };

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', updateReadingProgress);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', updateReadingProgress);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!post) {
    return <div className="p-8 text-center">Пост не найден</div>;
  }

  // Extract headings for table of contents
  const headings = post.content.match(/<h[23][^>]*>(.*?)<\/h[23]>/g) || [];
  const toc = headings.map(heading => {
    const text = heading.replace(/<[^>]*>/g, '');
    return { text, id: text.toLowerCase().replace(/\s+/g, '-') };
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-2xl mx-auto px-4 py-12"
    >
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200">
        <div className="h-full bg-blue-600" style={{ width: `${readingProgress}%` }}></div>
              </div>
      <Link to="/blog" className="text-blue-600 hover:underline mb-4 inline-block">← Назад к блогу</Link>
      <img src={post.imageUrl} alt={post.title} className="w-full h-64 object-cover rounded mb-6" />
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <div className="text-gray-500 mb-6">{post.date}</div>
      {loading ? (
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6 mb-4"></div>
        </div>
      ) : (
        <div className="prose max-w-none mb-8" style={{ lineHeight: 1.6, fontSize: '18px' }}>{post.content}</div>
      )}
      <div className="sticky top-4 bg-gray-100 p-4 rounded">
        <h2 className="text-xl font-bold mb-2">Оглавление</h2>
        <ul>
          {toc.map((item, index) => (
            <li key={index}><a href={`#${item.id}`} className="text-blue-600 hover:underline">{item.text}</a></li>
          ))}
        </ul>
      </div>
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Комментарии</h2>
        <p>Здесь будут комментарии или похожие статьи.</p>
    </div>
      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Загрузить ещё</button>
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 bg-blue-600 text-white rounded-full shadow-lg p-4 hover:bg-blue-700 transition-all duration-300"
          aria-label="Наверх"
        >
          ↑
        </button>
      )}
    </motion.div>
  );
} 