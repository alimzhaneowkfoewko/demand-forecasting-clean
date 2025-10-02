import React, { useState, useRef, useEffect } from "react";

const languages = [
  {
    code: "ru",
    label: "Русский",
    flag: (
      <svg width="18" height="12" viewBox="0 0 18 12" className="inline mr-1 align-middle"><rect width="18" height="12" rx="2" fill="#fff"/><rect y="4" width="18" height="4" fill="#0039A6"/><rect y="8" width="18" height="4" fill="#D52B1E"/></svg>
    ),
  },
  {
    code: "kz",
    label: "Қазақша",
    flag: (
      <svg width="18" height="12" viewBox="0 0 18 12" className="inline mr-1 align-middle"><rect width="18" height="12" rx="2" fill="#00AFCA"/><circle cx="9" cy="6" r="2" fill="#FFD600"/><rect x="2" y="2" width="1" height="8" rx="0.5" fill="#FFD600"/></svg>
    ),
  },
];

export default function LanguageSelector({ currentLang, onChange }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const current = languages.find((l) => l.code === currentLang) || languages[0];

  return (
    <div className="relative select-none" ref={dropdownRef}>
      <button
        className="flex items-center gap-1 px-2.5 py-1.5 border border-gray-200 rounded-lg bg-white/80 text-gray-900 font-semibold shadow-md hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm min-w-[90px] backdrop-blur-md hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        style={{ lineHeight: 1.2 }}
      >
        {current.flag}
        <span className="truncate font-semibold text-sm" style={{fontFamily: 'Inter, Arial, sans-serif'}}>{current.label}</span>
        <svg
          className={`w-3 h-3 ml-1 transition-transform duration-200 ${open ? "rotate-180" : "rotate-0"}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        className={`absolute right-0 mt-2 w-36 bg-white/80 border border-gray-100 rounded-xl shadow-2xl ring-1 ring-black/5 backdrop-blur-xl transition-all duration-300 z-30 origin-top-right ${open ? "opacity-100 visible scale-100 translate-y-0" : "opacity-0 invisible scale-95 -translate-y-2"}`}
        style={{ minWidth: 100 }}
        role="listbox"
      >
        {languages.map((lang) => (
          <button
            key={lang.code}
            className={`w-full flex items-center px-2.5 py-1.5 text-gray-900 hover:bg-gradient-to-r hover:from-blue-100 hover:to-blue-50 hover:text-blue-700 transition-all duration-150 rounded-lg text-sm font-semibold relative ${currentLang === lang.code ? "bg-blue-50 text-blue-700" : ""}`}
            onClick={() => {
              onChange(lang.code);
              setOpen(false);
            }}
            role="option"
            aria-selected={currentLang === lang.code}
            style={{ lineHeight: 1.2 }}
          >
            {currentLang === lang.code && (
              <span className="absolute left-0 top-0 h-full w-1 rounded-l-lg bg-gradient-to-b from-blue-400 to-blue-600" />
            )}
            <span className="pl-1 flex items-center">{lang.flag}<span className="truncate ml-1" style={{fontFamily: 'Inter, Arial, sans-serif'}}>{lang.label}</span></span>
          </button>
        ))}
      </div>
    </div>
  );
}
