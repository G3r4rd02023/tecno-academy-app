import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://api-academy.runasp.net/api';

const publicApi = axios.create({
  baseURL: API_URL,
});

// Solo el interceptor de limpieza, SIN auth
publicApi.interceptors.response.use(
  (response) => {
    const data = response.data;
    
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

export default publicApi;
