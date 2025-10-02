// src/components/FAQ.jsx
import { useRef, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { faqData } from "../data/faq";

const allQuestions = faqData.flatMap(cat => cat.items);

function ChevronIcon({ open }) {
  return (
    <svg
      className={`w-5 h-5 ml-2 text-gray-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function QuestionIcon() {
  return (
    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 text-white mr-3 shadow-sm">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M12 14a4 4 0 100-8 4 4 0 000 8z" /></svg>
    </span>
  );
}

export default function FAQ() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(null);
  const [mounted, setMounted] = useState(false);
  const topRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="bg-white py-20 min-h-screen relative overflow-hidden">
      {/* Мягкий светлый градиент снизу */}
      <div className="absolute left-0 bottom-0 w-full h-64 z-0" style={{pointerEvents:'none'}}>
        <div className="w-full h-full bg-gradient-to-t from-[#f1f5fa] to-white" />
      </div>
      {/* SVG-волна сверху */}
      <svg className="absolute top-0 left-0 w-full h-16" viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill="#e0e7ff" fillOpacity="0.7" d="M0,40 C360,80 1080,0 1440,40 L1440,0 L0,0 Z" />
      </svg>
      {/* Radial-gradient тень под контейнером */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[600px] h-40 z-0" style={{filter:'blur(32px)'}}>
        <div className="w-full h-full rounded-full bg-gradient-to-t from-blue-200/40 to-transparent" />
      </div>
      <div ref={topRef} className={`max-w-3xl mx-auto px-4 space-y-6 relative z-10 bg-white/70 backdrop-blur-md rounded-3xl shadow-2xl ring-1 ring-blue-100/60 animate-fadein ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} transition-all duration-700`} style={{boxShadow: '0 8px 48px 0 rgba(59,130,246,0.13), 0 1.5px 8px 0 rgba(59,130,246,0.08)'}}>
        {/* SVG-лампочка в углу (яркая, glow) */}
        <svg className="absolute -top-10 right-8 w-24 h-24 opacity-60 pointer-events-none drop-shadow-[0_8px_32px_rgba(99,102,241,0.25)]" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="32" fill="#6366f1" fillOpacity="0.18"/><path d="M32 14a12 12 0 0 1 6.7 21.9c-.5.4-.7 1-.7 1.6v2.5a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-2.5c0-.6-.2-1.2-.7-1.6A12 12 0 0 1 32 14Z" stroke="#6366f1" strokeWidth="2"/><rect x="27" y="42" width="10" height="3" rx="1.5" fill="#6366f1" fillOpacity="0.18"/><rect x="29" y="47" width="6" height="2" rx="1" fill="#6366f1" fillOpacity="0.18"/></svg>
        {/* Инфопанель */}
        <div className="flex justify-center items-center gap-2 text-xs text-blue-400 font-semibold pt-6 pb-1">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#6366f1" strokeWidth="2" fill="none"/><path stroke="#6366f1" strokeWidth="2" d="M12 8v4l2 2"/></svg>
          {t("faq.info", {
            count: allQuestions.length,
            date: "май 2025",
        })}
        </div>
        {/* Заголовок */}
        <h2 className="text-4xl font-extrabold text-gray-900 text-center">{t("faq.title")}</h2>
        <p className="mt-2 text-lg text-gray-500 text-center">{t("faq.subtitle")}</p>
        {/* FAQ-аккордеоны */}
        <div className="space-y-1 divide-y divide-gray-100">
          {allQuestions.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`group bg-white/20 shadow-lg rounded-xl transition-colors duration-200 overflow-hidden flex ${i !== 0 ? 'pt-2' : ''}`}
              >
                {/* Цветная полоска слева у открытого */}
                <div className={`transition-all duration-200 w-1.5 ${isOpen ? 'bg-gradient-to-b from-blue-400 to-indigo-400' : 'bg-transparent'}`}></div>
                <button
                  className="flex-1 flex items-center justify-between p-4 cursor-pointer text-lg font-medium text-gray-900 select-none outline-none focus:bg-gray-100 group-open:bg-gray-50 hover:bg-gray-50 transition-colors rounded-xl"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  tabIndex={0}
                  type="button"
                >
                  <span className="flex items-center">
                    <QuestionIcon />
                    {t(`faq.questions.${i}.question`)}
                  </span>
                  <ChevronIcon open={isOpen} />
                </button>
                <div className={`... ${isOpen ? 'block' : 'hidden'}`}>
                  {t(`faq.questions.${i}.answer`)}
               </div>
              </div>
            );
          })}
        </div>
        {/* Отступ снизу для sticky-кнопки */}
        <div className="h-24" />
      </div>
      {/* SVG-волна внизу */}
      <svg className="absolute bottom-0 left-0 w-full h-16" viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill="#e0e7ff" fillOpacity="0.7" d="M0,40 C360,0 1080,80 1440,40 L1440,80 L0,80 Z" />
      </svg>
      {/* Фиксированная кнопка обратной связи по центру снизу */}
      <div className="fixed left-1/2 -translate-x-1/2 bottom-8 z-50 flex justify-center w-full pointer-events-none">
        <a
          href="/contact"
          className="pointer-events-auto px-8 py-3 text-lg font-semibold text-white rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 shadow-2xl transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400"
          style={{minWidth:'320px', textAlign:'center'}}>
          {t('faq.cta')}
        </a>
      </div>
      <style>{`
        .animate-fadein { animation: fadein 0.7s cubic-bezier(.4,0,.2,1); }
        @keyframes fadein {
          from { opacity: 0; transform: translateY(32px); }
          to { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}
