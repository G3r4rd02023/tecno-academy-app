export default function ProgressBar({ percentage, size = 'md', showLabel = true }) {
  const clampedPercentage = Math.min(100, Math.max(0, percentage));
  const sizeClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4'
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs text-slate-400">Progreso</span>
          <span className="text-xs font-semibold text-purple-400">
            {clampedPercentage}%
          </span>
        </div>
      )}
      <div className={`w-full bg-slate-700 rounded-full overflow-hidden ${sizeClasses[size]}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            clampedPercentage === 100
              ? 'bg-gradient-to-r from-green-500 to-emerald-500'
              : 'bg-gradient-to-r from-purple-600 to-blue-600'
          }`}
          style={{ width: `${clampedPercentage}%` }}
        />
      </div>
    </div>
  );
}
