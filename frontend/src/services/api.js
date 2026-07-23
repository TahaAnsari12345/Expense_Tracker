import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5001' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('expense_tracker_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const getExpenses = () => api.get('/expenses');
export const addExpense = (expense) => api.post('/expenses', expense);
export const updateExpense = (id, expense) => api.put(`/expenses/${id}`, expense);
export const deleteExpense = (id) => api.delete(`/expenses/${id}`);
export const loginUser = (credentials) => api.post('/auth/login', credentials);
export const registerUser = (user) => api.post('/auth/register', user);
