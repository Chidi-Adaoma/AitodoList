
import axios from 'axios';
import { getToken } from '../utils/storage';

const API_URL = "http://192.168.24.226:8000";

const apiClient = axios.create({
    baseURL: API_URL,
    timeout: 60000,
});

apiClient.interceptors.request.use(async (config) => {
    const token = await getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export const registerUser = async (userData) => {
    return axios.post(`${API_URL}/users/register/`,userData);
};

export const loginUser = async (userData) => {
    return apiClient.post('/users/token/', userData);
};

export const logoutUser = async (refresh) => {
    return apiClient.post('/users/logout/', refresh);
};

export const createTask = async (taskData) => {
    return apiClient.post('/tasks/',taskData);
};

export const getTasks = async () => {
    return apiClient.get('/tasks/');
};


export const editTask = async (taskId,taskData) => {
    if (!taskId) {
        console.error('Invalid taskId:', taskId);
        throw new Error('Task ID is required for editing a task.');
    }else{
    return apiClient.put(`/tasks/${taskId}/`, taskData);
    }
};

export const singleTaskPrev = async (taskId) => {
    if (!taskId) {
        console.error('Invalid taskId:', taskId);
        throw new Error('Task ID is required for editing a task.');
    }else{
    return apiClient.get(`/tasks/${taskId}/`);
    }
};

export const CompletedTask = async(taskId,taskfeedback) =>{
    if (!taskId) {
        console.error('Invalid taskId:', taskId);
        throw new Error('Task ID is required for editing a task.');
    }else{
    return apiClient.post(`/tasks/${taskId}/complete/`,taskfeedback);
    }
}
// export const fetchTaskDetails = async (taskId) => {
//     try {
//         const response = await fetch(`/api/tasks/${taskId}`); // Adjust API endpoint
//         if (!response.ok) {
//             throw new Error("Failed to fetch task details");
//         }
//         return await response.json();
//     } catch (error) {
//         console.error("Error fetching task details:", error);
//         throw error;
//     }
// };




export const deleteTask = (taskId) => {
    return apiClient.delete(`/tasks/${taskId}/`);
  };
  

  export const getFeedback = () => {
    return API.get('/feedback/');
  };
  
  export const submitFeedback = (feedbackData) => {
    return API.post('/feedback/', feedbackData);
  };