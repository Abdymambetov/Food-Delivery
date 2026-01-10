import axios from 'axios';

// const API_URL = 'http://localhost:8000/api';
const API_URL = 'http://192.168.88.241:8000/api';
// const API_URL = 'http://192.168.1.105:8000/api';
// const API_URL = 'http://0.0.0.0:8000/api';
// const API_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const response = await axios.post(`${API_URL}/auth/refresh/`, {
          refresh: refreshToken,
        });
        
        const { access } = response.data;
        localStorage.setItem('access_token', access);
        
        originalRequest.headers.Authorization = `Bearer ${access}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (username, password) =>
    api.post('/auth/login/', { username, password }),
  
  register: (data) =>
    api.post('/auth/register/', data),
  
  getCurrentUser: () =>
    api.get('/auth/me/'),
};

// Products API
export const productsAPI = {
  getAll: (category = null) =>
    api.get('/products/', { params: category ? { category } : {} }),
  
  getById: (id) =>
    api.get(`/products/${id}/`),
  
  search: (query) =>
    api.get('/products/', { params: { search: query } }),
};

// Categories API
export const categoriesAPI = {
  getAll: () =>
    api.get('/categories/'),
};

// Orders API
export const ordersAPI = {
  create: (data) =>
    api.post('/orders/', data),
  
  getMyOrders: () =>
    api.get('/orders/my_orders/'),
  
  getById: (id) =>
    api.get(`/orders/${id}/`),
  
  getAll: () =>
    api.get('/orders/'),
  
  updateStatus: (id, status) =>
    api.post(`/orders/${id}/update_status/`, { status }),
};

export default api;
