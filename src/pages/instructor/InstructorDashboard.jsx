import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import dashboardService from '../../services/dashboardService';

export default function InstructorDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await dashboardService.getInstructorDashboard();
      const dashboardData = response.data?.success ? response.data.data : response.data;
      setData(dashboardData);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar el dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center font-['Outfit']">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center font-['Outfit']">
        <div className="text-center">
          <div className="text-5xl mb-4">📊</div>
          <p className="text-slate-400 text-lg mb-4">{error}</p>
          <button
            onClick={loadDashboard}
            className="bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2.5 px-6 rounded-2xl transition-all"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const stats = [
    { label: 'Cursos publicados', value: data.totalCourses, icon: '📚' },
    { label: 'Alumnos inscritos', value: data.totalStudents, icon: '👥' },
    { label: 'Ingresos', value: `$${data.totalRevenue.toLocaleString()}`, icon: '💰' },
    { label: 'Paquetes', value: data.totalPackages, icon: '📦' }
  ];

  const maxRevenue = Math.max(...(data.monthlyRevenue?.map(r => r.revenue) || [0]), 1);

  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit'] pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold text-white">Dashboard</h1>
            <p className="text-slate-400 mt-2">Métricas clave de tu academia</p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/instructor/courses"
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-5 py-2.5 rounded-2xl text-sm font-semibold border border-slate-700 transition-all"
            >
              Gestionar cursos
            </Link>
            <Link
              to="/instructor/packages"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all"
            >
              Gestionar paquetes
            </Link>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{stat.icon}</span>
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-xs text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          {/* Revenue chart */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-5xl p-8 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Ingresos mensuales</h2>
            {data.monthlyRevenue && data.monthlyRevenue.length > 0 ? (
              <div className="space-y-1">
                <div className="flex items-end gap-3 h-48">
                  {data.monthlyRevenue.map((item, i) => {
                    const heightPct = (item.revenue / maxRevenue) * 100;
                    const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
                    const monthNum = parseInt(item.month.split('-')[1]) - 1;
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                        <span className="text-[10px] text-slate-500 font-semibold">
                          ${item.revenue > 0 ? Math.round(item.revenue) : ''}
                        </span>
                        <div
                          className="w-full rounded-t-lg bg-gradient-to-t from-purple-600 to-blue-500 transition-all duration-500 min-h-[4px]"
                          style={{ height: `${Math.max(heightPct, 2)}%` }}
                        />
                        <span className="text-[10px] text-slate-500 mt-1">{monthNames[monthNum]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-48 text-slate-500 text-sm">
                Sin datos de ingresos aún
              </div>
            )}
          </div>

          {/* Popular courses */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-5xl p-8 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Cursos más populares</h2>
            {data.popularCourses && data.popularCourses.length > 0 ? (
              <div className="space-y-3">
                {data.popularCourses.slice(0, 5).map((course, i) => (
                  <div
                    key={course.courseId}
                    className="flex items-center gap-4 bg-slate-800/30 rounded-2xl border border-slate-700/50 p-4"
                  >
                    <span className="w-8 h-8 bg-purple-500/10 rounded-xl flex items-center justify-center text-sm font-bold text-purple-400">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{course.title}</p>
                      <p className="text-xs text-slate-500">
                        {course.studentsCount} alumnos · ${course.revenue.toLocaleString()}
                      </p>
                    </div>
                    <Link
                      to={`/course/${course.courseId}`}
                      className="text-xs text-purple-400 hover:text-purple-300 font-semibold transition-colors"
                    >
                      Ver
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-48 text-slate-500 text-sm">
                Sin cursos publicados aún
              </div>
            )}
          </div>
        </div>

        {/* Packages stats */}
        {data.packages && data.packages.length > 0 && (
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-5xl p-8 shadow-2xl mb-10">
            <h2 className="text-xl font-bold text-white mb-6">Paquetes</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-slate-800/30 rounded-3xl border border-slate-700/50 p-5">
                <div className="text-2xl font-bold text-white">{data.totalPackagesSold}</div>
                <div className="text-xs text-slate-400 mt-1">Paquetes vendidos</div>
              </div>
              <div className="bg-slate-800/30 rounded-3xl border border-slate-700/50 p-5">
                <div className="text-2xl font-bold text-green-400">${data.packageRevenue.toLocaleString()}</div>
                <div className="text-xs text-slate-400 mt-1">Ingresos por paquetes</div>
              </div>
            </div>
            <div className="space-y-3 mt-6">
              {data.packages.map(pkg => (
                <div
                  key={pkg.packageId}
                  className="flex items-center gap-4 bg-slate-800/30 rounded-2xl border border-slate-700/50 p-4"
                >
                  <span className="text-xl">📦</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{pkg.title}</p>
                    <p className="text-xs text-slate-500">
                      {pkg.coursesCount} cursos · {pkg.salesCount} ventas · ${pkg.revenue.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
