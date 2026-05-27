import api from './api';

const certificateService = {
  getMyCertificates() {
    return api.get('/Certificates/my');
  },

  getCertificateById(id) {
    return api.get(`/Certificates/${id}`);
  },

  downloadCertificate(id) {
    return api.get(`/Certificates/${id}/download`, { responseType: 'blob' });
  },

  verifyCertificate(code) {
    return api.get(`/Certificates/verify/${code}`);
  },

  generateCourseCertificate(courseId) {
    return api.post(`/Certificates/generate/course/${courseId}`);
  },

  generatePackageCertificate(packageId) {
    return api.post(`/Certificates/generate/package/${packageId}`);
  }
};

export default certificateService;
