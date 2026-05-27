import { useState, useEffect, useCallback } from 'react';
import forumService from '../services/forumService';

export function useForum(courseId) {
  const [forum, setForum] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mutationLoading, setMutationLoading] = useState(false);

  const loadForum = useCallback(async () => {
    if (!courseId) return;
    try {
      setLoading(true);
      setError(null);
      const response = await forumService.getForum(courseId);
      const data = response.data?.success ? response.data.data : response.data;
      setForum(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    loadForum();
  }, [loadForum]);

  const createPost = useCallback(async (data) => {
    if (!courseId) return null;
    setMutationLoading(true);
    try {
      const response = await forumService.createPost(courseId, data);
      await loadForum();
      return response.data?.success ? response.data.data : response.data;
    } catch (err) {
      throw err.response?.data?.message || err.message;
    } finally {
      setMutationLoading(false);
    }
  }, [courseId, loadForum]);

  const updatePost = useCallback(async (postId, data) => {
    setMutationLoading(true);
    try {
      const response = await forumService.updatePost(postId, data);
      await loadForum();
      return response.data?.success ? response.data.data : response.data;
    } catch (err) {
      throw err.response?.data?.message || err.message;
    } finally {
      setMutationLoading(false);
    }
  }, [loadForum]);

  const deletePost = useCallback(async (postId) => {
    setMutationLoading(true);
    try {
      await forumService.deletePost(postId);
      await loadForum();
    } catch (err) {
      throw err.response?.data?.message || err.message;
    } finally {
      setMutationLoading(false);
    }
  }, [loadForum]);

  const createReply = useCallback(async (postId, data) => {
    setMutationLoading(true);
    try {
      const response = await forumService.createReply(postId, data);
      await loadForum();
      return response.data?.success ? response.data.data : response.data;
    } catch (err) {
      throw err.response?.data?.message || err.message;
    } finally {
      setMutationLoading(false);
    }
  }, [loadForum]);

  const markAsSolution = useCallback(async (commentId) => {
    setMutationLoading(true);
    try {
      const response = await forumService.markAsSolution(commentId);
      await loadForum();
      return response.data?.success ? response.data.data : response.data;
    } catch (err) {
      throw err.response?.data?.message || err.message;
    } finally {
      setMutationLoading(false);
    }
  }, [loadForum]);

  const pinComment = useCallback(async (commentId) => {
    setMutationLoading(true);
    try {
      const response = await forumService.pinComment(commentId);
      await loadForum();
      return response.data?.success ? response.data.data : response.data;
    } catch (err) {
      throw err.response?.data?.message || err.message;
    } finally {
      setMutationLoading(false);
    }
  }, [loadForum]);

  const isLocked = forum?.isLocked ?? false;

  return {
    forum,
    posts: forum?.posts ?? [],
    forumId: forum?.id,
    isLocked,
    loading,
    error,
    mutationLoading,
    createPost,
    updatePost,
    deletePost,
    createReply,
    markAsSolution,
    pinComment,
    refetch: loadForum
  };
}
