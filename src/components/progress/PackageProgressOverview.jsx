import { useState, useEffect } from 'react';
import ProgressBar from './ProgressBar';
import CourseProgressCard from './CourseProgressCard';
import progressService from '../../services/progressService';

export default function PackageProgressOverview({ packageId, packageTitle: initialTitle, className = '' }) {
  const [packageProgress, setPackageProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      try {
        const response = await progressService.getPackageProgress(packageId);
        const data = response.data?.success ? response.data.data : response.data;
        setPackageProgress(data);
      } catch (err) {
        console.error('Error fetching package progress:', err);
      } finally {
        setLoading(false);
      }
    }
    if (packageId) fetch();
  }, [packageId]);

  if (loading) {
    return (
      <div className="bg-slate-800/80 border border-slate-700/50 rounded-3xl p-5 animate-pulse">
        <div className="h-5 bg-slate-700 rounded w-1/3 mb-4" />
        <div className="h-3 bg-slate-700 rounded w-full mb-3" />
        <div className="h-16 bg-slate-700 rounded-2xl mb-2" />
        <div className="h-16 bg-slate-700 rounded-2xl" />
      </div>
    );
  }

  if (!packageProgress) return null;

  return (
    <div className={`bg-slate-800/80 border border-slate-700/50 rounded-3xl p-5 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-semibold text-lg">{packageProgress.packageTitle || initialTitle}</h3>
        <div className="text-right">
          <span className="text-sm font-bold text-purple-400">{packageProgress.globalPercentage}%</span>
          <span className="text-xs text-slate-400 ml-1">global</span>
        </div>
      </div>

      <div className="mb-4">
        <ProgressBar percentage={packageProgress.globalPercentage} size="md" />
      </div>

      <div className="space-y-2">
        {packageProgress.courses?.map(course => (
          <CourseProgressCard key={course.courseId} courseProgress={course} />
        ))}
      </div>
    </div>
  );
}
