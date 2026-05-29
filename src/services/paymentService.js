import api from './api';

const paymentService = {
  initiateCoursePayment: async (courseId) => {
    console.log('[PaymentService] POST /Payments/initiate', { courseId: parseInt(courseId) });
    const response = await api.post('/Payments/initiate', { courseId: parseInt(courseId) });
    console.log('[PaymentService] Response:', response.data);
    return response.data;
  },

  initiatePackagePayment: async (packageId) => {
    console.log('[PaymentService] POST /Payments/initiate/package', { packageId: parseInt(packageId) });
    const response = await api.post('/Payments/initiate/package', { packageId: parseInt(packageId) });
    console.log('[PaymentService] Response:', response.data);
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
