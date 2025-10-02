import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Получаем параметры из URL (например, ?access_token=... или ?code=...)
    const params = new URLSearchParams(window.location.search);
    const accessToken = params.get('access_token');
    const code = params.get('code');

    // Пример: если backend возвращает access_token напрямую
    if (accessToken) {
      localStorage.setItem('access_token', accessToken);
      navigate('/'); // редирект на главную
      return;
    }

    // Пример: если backend возвращает code, нужно обменять его на JWT
    if (code) {
      fetch('http://localhost:8000/api/auth/social/convert-token/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          grant_type: 'convert_token',
          client_id: 'your-client-id', // если требуется
          client_secret: 'your-client-secret', // если требуется
          backend: 'google-oauth2', // или facebook, apple
          token: code,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.access_token) {
            localStorage.setItem('access_token', data.access_token);
            navigate('/');
          } else {
            // обработка ошибки
            navigate('/auth?error=social');
          }
        });
    } else {
      // если нет токена и кода
      navigate('/auth?error=social');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-lg text-gray-700">Авторизация через соцсеть...</div>
    </div>
  );
};

export default AuthCallback; 