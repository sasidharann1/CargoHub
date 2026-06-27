import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5010/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add interceptor to attach auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('cargoHubToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
