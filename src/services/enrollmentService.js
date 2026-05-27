import api from './api';
import publicApi from './publicApi';

const enrollmentService = {
  enroll: async (courseId) => {
    const response = await api.post(`/Enrollments/enroll/${courseId}`);
    return response.data;
  },

  getMyEnrollments: async () => {
    const response = await api.get('/Enrollments/my');
    return response.data;
  },

  checkEnrollment: async (courseId) => {
    const response = await api.get(`/Enrollments/check/${courseId}`);
    return response.data;
  },

  getCoursePublicDetail: async (courseId) => {
    const response = await api.get(`/Enrollments/public/${courseId}`);
    return response.data;
  }
};

export default enrollmentService;