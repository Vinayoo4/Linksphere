import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api/v2',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const contentApi = {
  getNewsletters: () => api.get('/newsletters'),
  getResources: () => api.get('/resources'),
  getUsers: () => api.get('/users'),
  // Admin routes
  createNewsletter: (data: Record<string, unknown>) => api.post('/admin/newsletters', data),
};

export default api;
