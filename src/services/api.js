import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://api-academy.runasp.net/api';

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor para añadir el token a las peticiones
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para limpiar la respuesta de metadata de .NET ($id, $values)
api.interceptors.response.use(
  (response) => {
    // Skip transformation for blob/file responses (e.g. PDF download)
    if (response.config.responseType === 'blob') {
      return response;
    }

    const data = response.data;
    
    // Función recursiva para limpiar $values
    const flatten = (obj) => {
      if (!obj || typeof obj !== 'object') return obj;
      
      if (Array.isArray(obj)) {
        return obj.map(flatten);
      }
      
      if (obj.$values && Array.isArray(obj.$values)) {
        return obj.$values.map(flatten);
      }
      
      const newObj = {};
      for (const key in obj) {
        if (key !== '$id' && key !== '$ref') {
          newObj[key] = flatten(obj[key]);
        }
      }
      return newObj;
    };

    response.data = flatten(data);
    return response;
  },
  (error) => Promise.reject(error)
);

export default api;
