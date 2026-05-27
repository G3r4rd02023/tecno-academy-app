import api from './api';

const forumService = {
  getForum(courseId) {
    return api.get(`/courses/${courseId}/forum`);
  },

  createPost(courseId, data) {
    return api.post(`/courses/${courseId}/forum/posts`, data);
  },

  updatePost(postId, data) {
    return api.put(`/forum/posts/${postId}`, data);
  },

  deletePost(postId) {
    return api.delete(`/forum/posts/${postId}`);
  },

  createReply(postId, data) {
    return api.post(`/forum/posts/${postId}/replies`, data);
  },

  markAsSolution(commentId) {
    return api.post(`/forum/comments/${commentId}/solution`);
  },

  pinComment(commentId) {
    return api.post(`/forum/comments/${commentId}/pin`);
  },

  updateForum(courseId, data) {
    return api.put(`/courses/${courseId}/forum`, data);
  }
};

export default forumService;
