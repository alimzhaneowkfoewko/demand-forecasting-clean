import axios from 'axios';
import { getCsrfToken } from '../utils/getCsrfToken';

/**
 * Экземпляр Axios для API статей блога
 */
const blogApi = axios.create({
  baseURL: 'http://localhost:8000/api/blog/',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'X-CSRFToken': getCsrfToken()
  },
});

export default blogApi;
