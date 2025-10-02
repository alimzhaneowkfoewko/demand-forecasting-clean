// src/pages/Auth.jsx

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFacebook, FaApple, FaEye, FaEyeSlash } from 'react-icons/fa';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { useTranslation } from 'react-i18next';

const Auth = () => {
  const { t } = useTranslation();  // <-- получаем функцию t()

  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Убираем ошибку при вводе
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Email
    if (!formData.email) {
      newErrors.email = t('auth.errors.emailRequired');
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t('auth.errors.emailInvalid');
    }

    // Password
    if (!formData.password) {
      newErrors.password = t('auth.errors.passwordRequired');
    } else if (formData.password.length < 8) {
      newErrors.password = t('auth.errors.passwordTooShort');
    }

    // Если это регистрация, проверяем имя и совпадение паролей
    if (activeTab === 'register') {
      if (!formData.name) {
        newErrors.name = t('auth.errors.nameRequired');
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = t('auth.errors.passwordsMismatch');
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // TODO: здесь ваша логика отправки формы
    console.log('Form submitted:', formData);
  };

  const SOCIAL_LOGIN_URLS = {
    google:  'http://localhost:8000/api/auth/social/google/?process=login',
    facebook:'http://localhost:8000/api/auth/social/facebook/?process=login',
    apple:   'http://localhost:8000/api/auth/social/apple/?process=login'
  };

  const handleSocialAuth = (provider) => {
    window.location.href = SOCIAL_LOGIN_URLS[provider];
  };

  return (
    <GoogleOAuthProvider clientId="560564843134-slgd7rt1ui6e1mno6m4kttv01bhu3l5l.apps.googleusercontent.com">
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          {/* Auth Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Tabs */}
            <div className="flex">
              <button
                onClick={() => setActiveTab('login')}
                className={`flex-1 py-4 text-center font-medium transition-colors ${
                  activeTab === 'login'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t('auth.tabs.login')}
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className={`flex-1 py-4 text-center font-medium transition-colors ${
                  activeTab === 'register'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t('auth.tabs.register')}
              </button>
            </div>

            {/* Form Container */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {activeTab === 'login'
                      ? t('auth.titles.login')
                      : t('auth.titles.register')}
                  </h2>

                  {/* Social Auth Buttons */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    <GoogleLogin
                      onSuccess={async credentialResponse => {
                        try {
                          const res = await fetch(
                            'http://localhost:8000/api/auth/social/google/',
                            {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({
                                id_token: credentialResponse.credential
                              })
                            }
                          );
                          if (!res.ok) throw new Error('Server auth error');
                          const data = await res.json();

                          // Сохраняем токены
                          localStorage.setItem('accessToken', data.access_token);
                          localStorage.setItem('refreshToken', data.refresh_token);

                          // Редирект на главную
                          window.location.href = '/';
                        } catch (e) {
                          alert(t('auth.alerts.serverAuthError'));
                          console.error(e);
                        }
                      }}
                      onError={() => {
                        alert(t('auth.alerts.googleAuthError'));
                      }}
                    />
                    <button
                      onClick={() => handleSocialAuth('facebook')}
                      className="flex items-center justify-center py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <FaFacebook className="text-blue-600 mr-2" />
                      <span className="text-sm">{t('auth.social.facebook')}</span>
                    </button>
                    <button
                      onClick={() => handleSocialAuth('apple')}
                      className="flex items-center justify-center py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <FaApple className="text-gray-900 mr-2" />
                      <span className="text-sm">{t('auth.social.apple')}</span>
                    </button>
                  </div>

                  {/* OR Separator */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">
                        {
                          t('auth.social.orEmail', {
                            action:
                              activeTab === 'login' ? 'войдите' : 'зарегистрируйтесь'
                          })
                        }
                      </span>
                    </div>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {activeTab === 'register' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {t('auth.fields.name')}
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full px-3 py-2 border ${
                            errors.name ? 'border-red-500' : 'border-gray-300'
                          } rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        />
                        {errors.name && (
                          <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                        )}
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {t('auth.fields.email')}
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border ${
                          errors.email ? 'border-red-500' : 'border-gray-300'
                        } rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {t('auth.fields.password')}
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          className={`w-full px-3 py-2 border ${
                            errors.password ? 'border-red-500' : 'border-gray-300'
                          } rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                      )}
                    </div>

                    {activeTab === 'register' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {t('auth.fields.confirmPassword')}
                        </label>
                        <input
                          type="password"
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          className={`w-full px-3 py-2 border ${
                            errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                          } rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        />
                        {errors.confirmPassword && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors.confirmPassword}
                          </p>
                        )}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      {activeTab === 'login'
                        ? t('auth.buttons.submitLogin')
                        : t('auth.buttons.submitRegister')
                      }
                    </button>
                  </form>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </GoogleOAuthProvider>
  );
};

export default Auth;
