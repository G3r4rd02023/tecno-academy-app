import { useState, useEffect, useCallback } from 'react';
import progressService from '../services/progressService';

export function useProgress(courseId) {
  const [courseProgress, setCourseProgress] = useState(null);
  const [lessonProgress, setLessonProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCourseProgress = useCallback(async () => {
    if (!courseId) return;
    try {
      setLoading(true);
      const response = await progressService.getCourseProgress(courseId);
      const data = response.data?.success ? response.data.data : response.data;
      setCourseProgress(data);
      return data;
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  const fetchLessonProgress = useCallback(async () => {
    if (!courseId) return;
    try {
      const response = await progressService.getCourseLessonProgress(courseId);
      const data = response.data?.success ? response.data.data : response.data;
      setLessonProgress(Array.isArray(data) ? data : []);
      return data;
    } catch (err) {
      console.error('Error fetching lesson progress:', err);
      return [];
    }
  }, [courseId]);

  useEffect(() => {
    if (courseId) {
      fetchCourseProgress();
      fetchLessonProgress();
    }
  }, [courseId, fetchCourseProgress, fetchLessonProgress]);

  const markComplete = useCallback(async (lessonId) => {
    try {
      const response = await progressService.markLessonComplete(lessonId);
      const data = response.data?.success ? response.data.data : response.data;
      await fetchCourseProgress();
      await fetchLessonProgress();
      return data;
    } catch (err) {
      throw err.response?.data?.message || err.message;
    }
  }, [fetchCourseProgress, fetchLessonProgress]);

  const markIncomplete = useCallback(async (lessonId) => {
    try {
      const response = await progressService.markLessonIncomplete(lessonId);
      await fetchCourseProgress();
      await fetchLessonProgress();
    } catch (err) {
      throw err.response?.data?.message || err.message;
    }
  }, [fetchCourseProgress, fetchLessonProgress]);

  const trackView = useCallback(async (lessonId) => {
    try {
      await progressService.trackLessonView(lessonId);
    } catch (err) {
      console.error('Error tracking lesson view:', err);
    }
  }, []);

  const isLessonCompleted = useCallback((lessonId) => {
    return lessonProgress.some(lp => lp.lessonId === lessonId && lp.completed);
  }, [lessonProgress]);

  const completionPercentage = courseProgress?.percentage ?? 0;
  const isCompleted = courseProgress?.isCompleted ?? false;
  const totalLessons = courseProgress?.totalLessons ?? 0;
  const completedLessons = courseProgress?.completedLessons ?? 0;
  const lastLessonId = courseProgress?.lastLessonId;

  return {
    courseProgress,
    lessonProgress,
    loading,
    error,
    markComplete,
    markIncomplete,
    trackView,
    isLessonCompleted,
    completionPercentage,
    isCompleted,
    totalLessons,
    completedLessons,
    lastLessonId,
    refetch: fetchCourseProgress
  };
}
