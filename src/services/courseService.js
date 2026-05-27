import api from './api';
import publicApi from './publicApi';

const courseService = {
  // --- Cursos ---
  getAll: async () => {
    const response = await api.get('/Courses');
    return response.data;
  },

  getMyCourses: async () => {
    const response = await api.get('/Courses/my');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/Courses/${id}`);
    return response.data;
  },

  // Endpoints públicos (sin autenticación)
  getByIdPublic: async (id) => {
    const response = await publicApi.get(`/Courses/${id}`);
    return response.data;
  },

  getModulesPublic: async (courseId) => {
    const response = await publicApi.get(`/Courses/${courseId}/Modules`);
    return response.data;
  },

  getLessonsPublic: async (courseId, moduleId) => {
    const response = await publicApi.get(`/Courses/${courseId}/Modules/${moduleId}/Lessons`);
    return response.data;
  },

  create: async (courseData) => {
    const response = await api.post('/Courses', courseData);
    return response.data;
  },

  update: async (id, courseData) => {
    const response = await api.put(`/Courses/${id}`, courseData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/Courses/${id}`);
    return response.data;
  },

  publish: async (id) => {
    const response = await api.post(`/Courses/${id}/publish`);
    return response.data;
  },

  unpublish: async (id) => {
    const response = await api.post(`/Courses/${id}/unpublish`);
    return response.data;
  },

  uploadImage: async (id, base64Image) => {
    const endpoint = id && id !== 'temp' ? `/Courses/${id}/image` : '/Courses/upload-image';
    const response = await api.post(endpoint, { ImageBase64: base64Image });
    return response.data;
  },

  // --- Módulos ---
  getModules: async (courseId) => {
    const response = await api.get(`/Courses/${courseId}/Modules`);
    return response.data;
  },

  createModule: async (courseId, moduleData) => {
    const response = await api.post(`/Courses/${courseId}/Modules`, moduleData);
    return response.data;
  },

  updateModule: async (courseId, moduleId, moduleData) => {
    const response = await api.put(`/Courses/${courseId}/Modules/${moduleId}`, moduleData);
    return response.data;
  },

  deleteModule: async (courseId, moduleId) => {
    const response = await api.delete(`/Courses/${courseId}/Modules/${moduleId}`);
    return response.data;
  },

  // --- Lecciones ---
  getLessons: async (courseId, moduleId) => {
    const response = await api.get(`/Courses/${courseId}/Modules/${moduleId}/Lessons`);
    return response.data;
  },

  createLesson: async (courseId, moduleId, lessonData) => {
    const response = await api.post(`/Courses/${courseId}/Modules/${moduleId}/Lessons`, lessonData);
    return response.data;
  },

  updateLesson: async (courseId, moduleId, lessonId, lessonData) => {
    const response = await api.put(`/Courses/${courseId}/Modules/${moduleId}/Lessons/${lessonId}`, lessonData);
    return response.data;
  },

  deleteLesson: async (courseId, moduleId, lessonId) => {
    const response = await api.delete(`/Courses/${courseId}/Modules/${moduleId}/Lessons/${lessonId}`);
    return response.data;
  }
};

export default courseService;
