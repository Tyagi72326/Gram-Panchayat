// File: frontend/src/api.js
// Axios instance + helper functions
import axios from 'axios';

const API_BASE = process.env.API_BASE || 'http://localhost:5000/api';

const axiosInstance = axios.create({
  baseURL: API_BASE,
});

export const setAuthToken = token => {
  if (token) axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  else delete axiosInstance.defaults.headers.common['Authorization'];
};

export default axiosInstance;
