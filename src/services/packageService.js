import api from './api';
import publicApi from './publicApi';

const packageService = {
  getAll: async () => {
    const response = await publicApi.get('/Packages');
    return response.data;
  },

  getMyPackages: async () => {
    const response = await api.get('/Packages/my');
    return response.data;
  },

  getById: async (id) => {
    const response = await publicApi.get(`/Packages/${id}`);
    return response.data;
  },

  create: async (packageData) => {
    const response = await api.post('/Packages', packageData);
    return response.data;
  },

  update: async (id, packageData) => {
    const response = await api.put(`/Packages/${id}`, packageData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/Packages/${id}`);
    return response.data;
  },

  publish: async (id) => {
    const response = await api.post(`/Packages/${id}/publish`);
    return response.data;
  },

  unpublish: async (id) => {
    const response = await api.post(`/Packages/${id}/unpublish`);
    return response.data;
  },

  addCourse: async (packageId, courseId) => {
    const response = await api.post(`/Packages/${packageId}/courses`, { CourseId: courseId });
    return response.data;
  },

  removeCourse: async (packageId, courseId) => {
    const response = await api.delete(`/Packages/${packageId}/courses/${courseId}`);
    return response.data;
  },

  uploadImage: async (id, base64Image) => {
    const response = await api.post(`/Packages/${id}/image`, { ImageBase64: base64Image });
    return response.data;
  },

  enroll: async (id) => {
    const response = await api.post(`/Packages/${id}/enroll`);
    return response.data;
  }
};

export default packageService;