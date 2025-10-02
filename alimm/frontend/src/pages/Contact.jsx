// src/pages/Contact.jsx

import React, { useState, useEffect } from 'react';
import {
  FaEnvelope,
  FaPhone,
  FaTelegramPlane,
  FaWhatsapp,
  FaClock,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(''); // '', 'success', 'error'
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState(''); // 'success' | 'error'
  const [toastMsg, setToastMsg] = useState('');
  const [emailError, setEmailError] = useState('');
  const [nameError, setNameError] = useState('');
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [recentMessages, setRecentMessages] = useState([]);
  const [callMe, setCallMe] = useState(false);
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [callTime, setCallTime] = useState('');

  // Функция для получения CSRF токена
  const getCsrfToken = () => {
    const name = 'csrftoken';
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
      const cookies = document.cookie.split(';');
      for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();
        if (cookie.substring(0, name.length + 1) === name + '=') {
          cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
          break;
        }
      }
    }
    return cookieValue;
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  useEffect(() => {
    fetch('/api/contact/', {
      credentials: 'include', // Важно для получения CSRF токена
    })
      .then((res) => res.json())
      .then((data) => {
        const sorted = data
          .slice()
          .sort((a, b) =>
            (b.created_at || '').localeCompare(a.created_at || '')
          );
        setRecentMessages(sorted.slice(0, 5));
      })
      .catch(() => setRecentMessages([]));
  }, []);

  const validate = () => {
    let valid = true;
    setEmailError('');
    setNameError('');
    setPhoneError('');

    if (!name.trim()) {
      setNameError(t('contact.errors.nameRequired'));
      valid = false;
    }
    if (!email.trim()) {
      setEmailError(t('contact.errors.emailRequired'));
      valid = false;
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setEmailError(t('contact.errors.emailInvalid'));
      valid = false;
    }
    if (callMe && !phone.trim()) {
      setPhoneError(t('contact.errors.phoneRequired'));
      valid = false;
    }
    return valid;
  };

  const handleFileChange = (e) => {
    setFileError('');
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    } else {
      setFile(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('message', message);
    if (file) formData.append('attachment', file);
    if (callMe) {
      formData.append('call_me', 'true');
      formData.append('phone', phone);
      formData.append('call_time', callTime);
    }

    try {
      const response = await fetch('/api/contact/', {
        method: 'POST',
        body: formData,
        credentials: 'include', // Важно для отправки CSRF токена
        headers: {
          'X-CSRFToken': getCsrfToken(),
        },
      });
      if (response.ok) {
        setStatus('success');
        setShowToast(true);
        setToastType('success');
        setToastMsg(t('contact.messages.success'));
        setName('');
        setEmail('');
        setMessage('');
        setFile(null);
        setCallMe(false);
        setPhone('');
        setCallTime('');
      } else {
        setStatus('error');
        setShowToast(true);
        setToastType('error');
        setToastMsg(t('contact.messages.error'));
      }
    } catch (error) {
      setStatus('error');
      setShowToast(true);
      setToastType('error');
      setToastMsg(t('contact.messages.error'));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-12 px-4 sm:px-0">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 bg-white rounded-xl shadow-lg p-4 sm:p-8">
        {/* Левая часть: Контактная информация */}
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-700 mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-gray-600 mb-6 text-sm sm:text-base">
            {t('contact.subtitle')}
          </p>

          <div className="mb-4 flex items-center gap-2 text-sm sm:text-base">
            <FaEnvelope className="text-blue-500" />
            <span className="font-semibold">
              {t('contact.emailLabel')}
            </span>
            <a
              href="mailto:alimzhanusin@gmail.com"
              className="text-blue-600 hover:underline"
            >
              alimzhanusin@gmail.com
            </a>
          </div>

          <div className="mb-4 flex items-center gap-2 text-sm sm:text-base">
            <FaPhone className="text-green-500" />
            <span className="font-semibold">
              {t('contact.phoneLabel')}
            </span>
            <a
              href="tel:+77001234567"
              className="text-green-600 hover:underline"
            >
              +7 (747) 918-96-53
            </a>
          </div>

          <div className="mb-4 flex items-center gap-2 text-sm sm:text-base">
            <FaClock className="text-gray-500" />
            <span className="font-semibold">
              {t('contact.hoursLabel')}
            </span>
            <span className="text-gray-700">
              {t('contact.hoursValue')}
            </span>
          </div>

          <div className="mb-4 flex items-center gap-3 text-sm sm:text-base">
            <span className="font-semibold">
              {t('contact.socialLabel')}
            </span>
            <a
              href="https://t.me/usinalimzhann"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-600"
            >
              <FaTelegramPlane size={20} />
            </a>
            <a
              href="https://wa.me/7479189653"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-500 hover:text-green-700"
            >
              <FaWhatsapp size={20} />
            </a>
          </div>

          <div className="mb-4 flex items-center gap-2 text-sm sm:text-base">
            <FaMapMarkerAlt className="text-red-500" />
            <span className="font-semibold">
              {t('contact.addressLabel')}
            </span>
            <span className="text-gray-700">
              {t('contact.addressValue')}
            </span>
          </div>

          <div className="mt-6 rounded-xl overflow-hidden shadow-lg border border-gray-200 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-700">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2924.095964964839!2d76.9091863156866!3d43.2290199791376!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38836efb2e2e2e2f%3A0x123456789abcdef!2z0JrQvtC80L7QvdC-0LLQsNGPINCf0L7Qu9Cw0YHRgtCw0L3QuNGP!5e0!3m2!1sru!2skz!4v1680000000000!5m2!1sru!2skz"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t('contact.mapTitle')}
              className="w-full h-[200px] sm:h-[220px]"
            ></iframe>
          </div>
        </div>

        {/* Правая часть: Форма */}
        <form onSubmit={handleSubmit} className="space-y-4 w-full">
          {status === 'success' && (
            <p className="text-green-600 mb-4 text-sm sm:text-base">
              {t('contact.messages.success')}
            </p>
          )}
          {status === 'error' && (
            <p className="text-red-600 mb-4 text-sm sm:text-base">
              {t('contact.messages.error')}
            </p>
          )}

          <div>
            <label className="block mb-1 font-medium text-sm sm:text-base">
              {t('contact.labels.name')}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                nameError ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={t('contact.placeholder.name')}
            />
            {nameError && (
              <p className="text-red-500 text-sm mt-1">{nameError}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium text-sm sm:text-base">
              {t('contact.labels.email')}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                emailError ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder={t('contact.placeholder.email')}
            />
            {emailError && (
              <p className="text-red-500 text-sm mt-1">{emailError}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium text-sm sm:text-base">
              {t('contact.labels.message')}
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={4}
              placeholder={t('contact.placeholder.message')}
            />
          </div>

          <div>
            <label className="block mb-1 font-medium text-sm sm:text-base">
              {t('contact.fileLabel')}
            </label>
            <input
              type="file"
              onChange={handleFileChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              accept="image/*,application/pdf,.doc,.docx,.xls,.xlsx"
            />
            {file && (
              <p className="text-sm text-gray-600 mt-1">
                {t('contact.fileChosen')}: {file.name}
              </p>
            )}
            {fileError && (
              <p className="text-red-500 text-sm mt-1">{fileError}</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="callMe"
              checked={callMe}
              onChange={(e) => setCallMe(e.target.checked)}
              className="accent-blue-600"
            />
            <label htmlFor="callMe" className="text-sm sm:text-base">
              {t('contact.callMeLabel')}
            </label>
          </div>

          {callMe && (
            <div className="space-y-2">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  phoneError ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder={t('contact.placeholder.phone')}
              />
              {phoneError && (
                <p className="text-red-500 text-sm mt-1">{phoneError}</p>
              )}
              <input
                type="time"
                value={callTime}
                onChange={(e) => setCallTime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={t('contact.placeholder.callTime')}
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
          >
            {t('contact.send')}
          </button>
        </form>
      </div>

      {showToast && (
        <div
          className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 px-4 sm:px-6 py-3 rounded-lg shadow-lg text-white ${
            toastType === 'success' ? 'bg-green-600' : 'bg-red-600'
          }`}
          style={{ minWidth: 220, textAlign: 'center' }}
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
