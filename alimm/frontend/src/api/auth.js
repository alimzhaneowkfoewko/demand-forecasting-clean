import axios from 'axios';
import { getCsrfToken } from '../utils/getCsrfToken';

// Создаём экземпляр Axios для работы с эндпоинтами аутентификации
const authApi = axios.create({
  baseURL: 'http://localhost:8000/api/users/',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'X-CSRFToken': getCsrfToken()
  },
});

export default authApi;
