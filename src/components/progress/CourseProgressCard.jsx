import { Link } from 'react-router-dom';
import ProgressBar from './ProgressBar';

export default function CourseProgressCard({ courseProgress, className = '' }) {
  if (!courseProgress) return null;

  const {
    courseId,
    courseTitle,
    courseImageUrl,
    totalLessons,
    completedLessons,
    percentage,
    isCompleted
  } = courseProgress;

  return (
    <Link
      to={`/course/${courseId}`}
      className={`block bg-slate-800/80 border border-slate-700/50 rounded-3xl overflow-hidden hover:border-purple-500/30 transition-all duration-200 group ${className}`}
    >
      <div className="flex items-center gap-4 p-4">
        <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-700 flex-shrink-0">
          {courseImageUrl ? (
            <img src={courseImageUrl} alt={courseTitle} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-500">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold truncate group-hover:text-purple-400 transition-colors">
            {courseTitle}
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            {completedLessons} de {totalLessons} lecciones
          </p>
          <div className="mt-2">
            <ProgressBar percentage={percentage} size="sm" showLabel={false} />
          </div>
        </div>

        <div className="text-right flex-shrink-0">
          <div className={`text-lg font-bold ${isCompleted ? 'text-green-400' : 'text-purple-400'}`}>
            {percentage}%
          </div>
          {isCompleted && (
            <span className="text-xs text-green-500">Completado</span>
          )}
        </div>
      </div>
    </Link>
  );
}
