import axios from 'axios';

const API_BASE_URL = 'http://ec2-13-220-16-190.compute-1.amazonaws.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token if needed
api.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Handle different status codes
      if (error.response.status === 401) {
        // Handle unauthorized access
        console.error('Unauthorized access - please login');
      } else if (error.response.status === 404) {
        console.error('Resource not found');
      }
    }
    return Promise.reject(error);
  }
);

// Todo API calls
export const todoApi = {
  // Get all todos
  getAll: async () => {
    const response = await api.get('/todos');
    return response.data;
  },

  // Get single todo
  getById: async (id: string) => {
    const response = await api.get(`/todos/${id}`);
    return response.data;
  },

  // Create todo
  create: async (todo: { title: string; description?: string }) => {
    const response = await api.post('/todos', todo);
    return response.data;
  },

  // Update todo
  update: async (id: string, todo: { title: string; description?: string }) => {
    const response = await api.put(`/todos/${id}`, todo);
    return response.data;
  },

  // Delete todo
  delete: async (id: string) => {
    await api.delete(`/todos/${id}`);
  },

  // Toggle todo completion
  toggleCompletion: async (id: string) => {
    const response = await api.patch(`/todos/${id}/complete`);
    return response.data;
  },
};

export default api;
