// src/services/api.js
import axios from 'axios';

const BASE = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

const API = axios.create({
  baseURL: BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

// attach token from localStorage automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
