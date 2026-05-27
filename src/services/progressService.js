import api from './api';

const progressService = {
  markLessonComplete(lessonId) {
    return api.post(`/Progress/lessons/${lessonId}/complete`);
  },

  markLessonIncomplete(lessonId) {
    return api.delete(`/Progress/lessons/${lessonId}/complete`);
  },

  trackLessonView(lessonId) {
    return api.post(`/Progress/lessons/${lessonId}/view`);
  },

  getCourseProgress(courseId) {
    return api.get(`/Progress/courses/${courseId}`);
  },

  getCourseLessonProgress(courseId) {
    return api.get(`/Progress/courses/${courseId}/lessons`);
  },

  getMyProgress() {
    return api.get('/Progress/my');
  },

  getPackageProgress(packageId) {
    return api.get(`/Progress/packages/${packageId}`);
  },

  isCourseCompleted(courseId) {
    return api.get(`/Progress/courses/${courseId}/completed`);
  }
};

export default progressService;
