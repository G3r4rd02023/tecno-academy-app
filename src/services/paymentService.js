import api from './api';

const paymentService = {
  initiateCoursePayment: async (courseId) => {
    const response = await api.post('/Payments/initiate', { courseId: parseInt(courseId) });
    return response.data;
  },

  initiatePackagePayment: async (packageId) => {
    const response = await api.post('/Payments/initiate/package', { packageId: parseInt(packageId) });
    return response.data;
  },

  capturePayment: async (paymentId, orderId) => {
    const response = await api.post(`/Payments/capture/${paymentId}`, { orderId });
    return response.data;
  },

  getMyPayments: async () => {
    const response = await api.get('/Payments/my');
    return response.data;
  },

  getPaymentById: async (id) => {
    const response = await api.get(`/Payments/${id}`);
    return response.data;
  }
};

export default paymentService;
