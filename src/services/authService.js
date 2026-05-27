import api from './api';

const authService = {
  login: async (email, password) => {
    try {
      const response = await api.post('/Auth/login', { email, password });
      return response.data;
    } catch (error) {
      console.error('Error:', error);
      throw error.response?.data || { message: 'No se pudo conectar con el servidor (https://api-academy.runasp.net/api). Asegúrate de que el backend esté iniciado.' };
    }
  },

  register: async (name, email, password, role) => {
    try {
      const response = await api.post('/Auth/register', { name, email, password, role });
      return response.data;
    } catch (error) {
      console.error('Error:', error);
      throw error.response?.data || { message: 'No se pudo conectar con el servidor (https://api-academy.runasp.net/api). Asegúrate de que el backend esté iniciado.' };
    }
  },

  forgotPassword: async (email) => {
    try {
      const response = await api.post('/Auth/forgot-password', { email });
      return response.data;
    } catch (error) {
      console.error('Error:', error);
      throw error.response?.data || { message: 'No se pudo conectar con el servidor.' };
    }
  },

  resetPassword: async (token, newPassword) => {
    try {
      const response = await api.post('/Auth/reset-password', { token, newPassword });
      return response.data;
    } catch (error) {
      console.error('Error:', error);
      throw error.response?.data || { message: 'No se pudo conectar con el servidor.' };
    }
  },

  registerAdmin: async (name, email, password) => {
    try {
      const response = await api.post('/Auth/register', { name, email, password, role: 0 });
      return response.data;
    } catch (error) {
      console.error('Error:', error);
      throw error.response?.data || { message: 'No se pudo crear el administrador.' };
    }
  }
};

export default authService;
