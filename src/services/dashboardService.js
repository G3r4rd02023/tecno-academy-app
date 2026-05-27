import api from './api';

const dashboardService = {
  getInstructorDashboard() {
    return api.get('/instructor/dashboard');
  },

  getStudentDashboard() {
    return api.get('/student/dashboard');
  },

  getAdminDashboard() {
    return api.get('/admin/dashboard');
  }
};

export default dashboardService;
