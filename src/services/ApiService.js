// src/services/ApiService.js
import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api', // ✅ remove 'https' unless you're using SSL
  headers: {
    'Content-Type': 'application/json',
  },
});

// ✅ Automatically attach token to every request
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// ✅ Handle common errors (optional but helpful)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // auto logout or redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/'; // or use Vue router
    }
    return Promise.reject(error);
  }
);

export default apiClient;
