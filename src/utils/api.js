import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api', // Replace with your backend API URL
  timeout: 5000,
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const login = (credentials) => API.post('/auth/login/', credentials);

export const register = (userData) => API.post('/auth/register/', userData);

export const fetchTasks = () => API.get('/tasks/');

export const createTask = (taskData) => API.post('/tasks/', taskData);

export const editTask = (taskId, taskData) => API.put(`/tasks/${taskId}/`, taskData);

export const deleteTask = (taskId) => API.delete(`/tasks/${taskId}/`);

export default API;
