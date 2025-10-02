// src/api/cases.js
import axios from 'axios';
import { getCsrfToken } from '../utils/getCsrfToken';

/**
 * Экземпляр Axios для работы с API кейсов
 */
const casesApi = axios.create({
  baseURL: 'http://localhost:8000/api/cases',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'X-CSRFToken': getCsrfToken()
  },
});

export default casesApi;
