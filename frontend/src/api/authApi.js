import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

/**
 * Axios instance with base URL and JSON headers.
 * Automatically attaches JWT from localStorage on every request.
 */
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach Bearer token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('pitchmate_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Register a new user account.
 * @param {Object} userData - { firstName, lastName, email, password, role }
 */
export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

/**
 * Log in with email and password.
 * @param {Object} credentials - { email, password }
 */
export const loginUser = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

/**
 * Fetch the authenticated user's profile (requires valid JWT).
 */
export const getProfile = async () => {
  const response = await api.get('/auth/profile');
  return response.data;
};

export default api;
