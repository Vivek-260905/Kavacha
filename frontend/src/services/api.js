import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const kavachApi = {
  // Analysis endpoints
  analyzeMessage: async (text) => {
    const response = await api.post('/analyze/message', { text });
    return response.data;
  },
  
  analyzeUrl: async (url) => {
    const response = await api.post('/analyze/url', { url });
    return response.data;
  },
  
  analyzeUpi: async (upiId, message = '') => {
    const response = await api.post('/analyze/upi', { upiId, message });
    return response.data;
  },
  
  // Reporting endpoint
  reportScam: async (reportData) => {
    const response = await api.post('/report', reportData);
    return response.data;
  },
  
  // Awareness endpoint
  getScams: async () => {
    const response = await api.get('/scams');
    return response.data;
  }
};

export default api;
