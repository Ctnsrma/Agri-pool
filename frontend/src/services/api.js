import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add token to headers
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
};

// User APIs
export const userAPI = {
  getProfile: () => api.get('/users/me'),
  updateProfile: (userData) => api.put('/users/me', userData),
  getAllUsers: (params) => api.get('/users', { params }),
  getUserById: (id) => api.get(`/users/${id}`),
  deactivateUser: (id) => api.put(`/users/${id}/deactivate`),
};

// Transport APIs
export const transportAPI = {
  create: (data) => api.post('/transport', data),
  getAll: (params) => api.get('/transport', { params }),
  getMy: () => api.get('/transport/my'),
  getById: (id) => api.get(`/transport/${id}`),
  join: (id, data) => api.put(`/transport/${id}/join`, data),
  updateStatus: (id, data) => api.put(`/transport/${id}/status`, data),
  assignDriver: (id, data) => api.put(`/transport/${id}/assign-driver`, data),
};

// Vehicle APIs
export const vehicleAPI = {
  create: (data) => api.post('/vehicles', data),
  getAll: (params) => api.get('/vehicles', { params }),
  getMy: () => api.get('/vehicles/my'),
  getById: (id) => api.get(`/vehicles/${id}`),
  updateStatus: (id, data) => api.put(`/vehicles/${id}/status`, data),
  updateLoad: (id, data) => api.put(`/vehicles/${id}/load`, data),
  verify: (id, data) => api.put(`/vehicles/${id}/verify`, data),
};

export default api;
