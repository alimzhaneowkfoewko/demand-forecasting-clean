import React, { useState } from 'react';

const TestimonialCarousel = ({ testimonials }) => {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const t = testimonials[index];

  return (
    <div className="relative flex flex-col items-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-xl w-full text-center transition-all duration-500">
        <img src={t.photo} alt={t.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-4 border-blue-100" />
        <div className="text-lg font-semibold text-gray-900 mb-1">{t.name}</div>
        <div className="text-blue-600 text-sm mb-2">{t.position}</div>
        <div className="italic text-gray-700 mb-4">"{t.quote}"</div>
        {t.result && (
          <div className="text-green-600 font-bold text-base mb-2">{t.result}</div>
        )}
        <a href={t.caseLink} className="text-blue-500 hover:underline text-sm font-medium">Подробнее о кейсе</a>
      </div>
      <div className="flex gap-4 mt-6">
        <button onClick={prev} className="w-10 h-10 rounded-full bg-gray-100 hover:bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-600 transition">&#8592;</button>
        <button onClick={next} className="w-10 h-10 rounded-full bg-gray-100 hover:bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-600 transition">&#8594;</button>
      </div>
      <div className="mt-2 text-gray-400 text-xs">{index + 1} / {total}</div>
    </div>
  );
};

export default TestimonialCarousel; 