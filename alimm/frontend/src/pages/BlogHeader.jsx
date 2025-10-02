import React from 'react';

export default function BlogHeader() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-r from-blue-100 to-blue-300 shadow-lg rounded-lg px-6 py-16 mb-12">
      <svg
        className="absolute bottom-0 left-0 w-full h-12 text-white"
        preserveAspectRatio="none"
        viewBox="0 0 1200 120"
      >
        <path
          d="M0 0c150 100 350 100 600 0s450-100 600 0v120H0z"
          fill="currentColor"
        />
      </svg>
      <div className="relative text-center max-w-2xl mx-auto">
        <h1
          className="text-5xl font-extrabold text-gray-900 mb-4"
          style={{
            fontFamily: 'Poppins, Inter, Montserrat, sans-serif',
            fontWeight: 800,
            letterSpacing: '-0.5px',
            lineHeight: 1.2
          }}
        >
          Блог
        </h1>
        <p
          className="text-xl mb-6"
          style={{
            fontFamily: 'Inter, Poppins, Montserrat, sans-serif',
            fontWeight: 500,
            letterSpacing: '0.25px',
            color: 'rgba(33,100,200,0.85)',
            lineHeight: 1.4
          }}
        >
          Машиналық оқыту әлемін зерттеңіз
        </p>
        <div
          className="mx-auto mb-8 h-1 w-32 bg-blue-500 rounded-full transform scale-x-0 animate-scaleX origin-left"
          style={{ animationDuration: '400ms', animationDelay: '150ms' }}
        />
      </div>
      <style>{`
        @keyframes scaleX { to { transform: scaleX(1); } }
        .animate-scaleX { animation: scaleX 0.4s ease-out 0.15s forwards; }
      `}</style>
    </header>
  );
}
