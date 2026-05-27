import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import dashboardService from '../../services/dashboardService';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await dashboardService.getAdminDashboard();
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
    { label: 'Usuarios totales', value: data.totalUsers, icon: '👤' },
    { label: 'Estudiantes', value: data.totalStudents, icon: '🎓' },
    { label: 'Instructores', value: data.totalInstructors, icon: '👨‍🏫' },
    { label: 'Ingresos totales', value: `$${data.totalRevenue.toLocaleString()}`, icon: '💰' }
  ];

  const secondaryStats = [
    { label: 'Cursos publicados', value: data.totalCourses, icon: '📚' },
    { label: 'Paquetes', value: data.totalPackages, icon: '📦' },
    { label: 'Inscripciones activas', value: data.totalEnrollments, icon: '✅' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit'] pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold text-white">Panel de Administración</h1>
            <p className="text-slate-400 mt-2">Vista global de la plataforma</p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/admin/users"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all"
            >
              Usuarios
            </Link>
            <Link
              to="/instructor/courses"
              className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-2.5 rounded-2xl text-sm font-semibold border border-slate-700 transition-all"
            >
              Gestionar
            </Link>
          </div>
        </div>

        {/* Main stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-2xl">
              <span className="text-2xl">{stat.icon}</span>
              <div className="text-3xl font-bold text-white mb-1 mt-2">{stat.value}</div>
              <div className="text-xs text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Secondary stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {secondaryStats.map((stat, i) => (
            <div key={i} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-5 shadow-2xl">
              <span className="text-lg">{stat.icon}</span>
              <div className="text-2xl font-bold text-white mb-1 mt-2">{stat.value}</div>
              <div className="text-xs text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Top courses */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-5xl p-8 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Top Cursos</h2>
            {data.topCourses && data.topCourses.length > 0 ? (
              <div className="space-y-3">
                {data.topCourses.map((course, i) => (
                  <div
                    key={course.courseId}
                    className="flex items-center gap-4 bg-slate-800/30 rounded-2xl border border-slate-700/50 p-4"
                  >
                    <span className="w-8 h-8 bg-purple-500/10 rounded-xl flex items-center justify-center text-sm font-bold text-purple-400">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{course.title}</p>
                      <p className="text-xs text-slate-500">{course.studentsCount} alumnos inscritos</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-40 text-slate-500 text-sm">
                Sin cursos publicados
              </div>
            )}
          </div>

          {/* Recent enrollments */}
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-5xl p-8 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Últimas inscripciones</h2>
            {data.recentEnrollments && data.recentEnrollments.length > 0 ? (
              <div className="space-y-3">
                {data.recentEnrollments.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 bg-slate-800/30 rounded-2xl border border-slate-700/50 p-4"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
                      {item.studentName?.charAt(0)?.toUpperCase() || '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{item.studentName}</p>
                      <p className="text-xs text-slate-400 truncate">{item.courseTitle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-green-400">
                        {item.amountPaid > 0 ? `$${item.amountPaid}` : 'Gratis'}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {new Date(item.enrollmentDate).toLocaleDateString('es-MX')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-40 text-slate-500 text-sm">
                Sin inscripciones recientes
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
