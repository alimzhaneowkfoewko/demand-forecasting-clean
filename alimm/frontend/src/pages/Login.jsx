import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCsrfToken } from '../utils/getCsrfToken'

/**
 * Страница входа (Login) для ForecastX
 */
export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const response = await fetch('/accounts/login/', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'X-CSRFToken': getCsrfToken(),
        },
        body: `username=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
      })
      if (!response.ok) {
        const data = await response.json()
        setError(data.error || 'Ошибка авторизации')
        return
      }
      const data = await response.json()
      localStorage.setItem('access', data.access)
      localStorage.setItem('refresh', data.refresh)
      setEmail('')
      setPassword('')
      setError('')
      navigate('/')
    } catch (err) {
      setError('Ошибка сети или сервера')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-16 p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-bold mb-4">Вход в ForecastX</h1>
      {error && <p className="text-red-600 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 p-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Пароль</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 p-2 rounded"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-primary text-white py-2 rounded hover:bg-accentStart transition"
        >
          Войти
        </button>
      </form>
    </div>
  )
}
