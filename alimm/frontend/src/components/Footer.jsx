import React from 'react';
import { Link } from 'react-router-dom';
import { FaTwitter, FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white shadow-inner">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <nav className="-mx-5 -my-2 flex flex-wrap justify-center" aria-label="Footer">
          <div className="px-5 py-2">
            <Link to="/about" className="text-base text-gray-500 hover:text-gray-900">
              О нас
            </Link>
          </div>
          <div className="px-5 py-2">
            <Link to="/methodology" className="text-base text-gray-500 hover:text-gray-900">
              Методология
            </Link>
          </div>
          <div className="px-5 py-2">
            <Link to="/cases" className="text-base text-gray-500 hover:text-gray-900">
              Кейсы
            </Link>
          </div>
          <div className="px-5 py-2">
            <Link to="/blog" className="text-base text-gray-500 hover:text-gray-900">
              Блог
            </Link>
          </div>
          <div className="px-5 py-2">
            <Link to="/faq" className="text-base text-gray-500 hover:text-gray-900">
              FAQ
            </Link>
          </div>
          <div className="px-5 py-2">
            <Link to="/contact" className="text-base text-gray-500 hover:text-gray-900">
              Контакты
            </Link>
          </div>
        </nav>
      </div>
    </footer>
  );
};

export default Footer; 