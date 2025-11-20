import axios from 'axios';
import Cookies from 'js-cookie';

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true
});

API.interceptors.request.use((config) => {
  // Only access Cookies on client side
  if (typeof window !== 'undefined') {
    const token = Cookies.get('access');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor for better error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      if (typeof window !== 'undefined') {
        Cookies.remove('access');
        Cookies.remove('refresh');
        window.location.href = '/auth/login';
      }
    }
    return Promise.reject(error);
  }
);

export default API;

// Mock authService if not implemented yet
export const authService = {
  login: async (email, password) => {
    const response = await API.post('/auth/login', { email, password });
    return response.data;
  },
  
  register: async (userData) => {
    const response = await API.post('/auth/register', userData);
    return response.data;
  },
  
  getCurrentUser: async () => {
    const response = await API.get('/auth/me');
    return response.data;
  }
};