import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import enrollmentService from '../services/enrollmentService';
import progressService from '../services/progressService';
import dashboardService from '../services/dashboardService';
import ProgressBar from '../components/progress/ProgressBar';
import CourseProgressCard from '../components/progress/CourseProgressCard';
import PackageProgressOverview from '../components/progress/PackageProgressOverview';

const MyCoursesPage = () => {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [courseProgressList, setCourseProgressList] = useState([]);
  const [studentDashboard, setStudentDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('courses');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const enrollData = await enrollmentService.getMyEnrollments();
      setEnrollments(enrollData);

      let progressData = [];
      try {
        const response = await progressService.getMyProgress();
        const raw = response.data?.success ? response.data.data : response.data;
        progressData = Array.isArray(raw) ? raw : [];
      } catch {
        console.log('Progreso no disponible aún');
      }
      setCourseProgressList(progressData);

      try {
        const dashResponse = await dashboardService.getStudentDashboard();
        const dashData = dashResponse.data?.success ? dashResponse.data.data : dashResponse.data;
        setStudentDashboard(dashData);
      } catch {
        console.log('Dashboard no disponible aún');
      }
    } catch (err) {
      setError('Error al cargar tus cursos');
    } finally {
      setLoading(false);
    }
  };

  const activeEnrollments = enrollments.filter(e => e.paid && e.status === 'Active');
  const pendingEnrollments = enrollments.filter(e => !e.paid || e.status === 'Pending');
  const packageIds = [...new Set(activeEnrollments.filter(e => e.packageId).map(e => e.packageId))];

  const filteredProgress = courseProgressList.filter(cp => {
    if (filter === 'in-progress') return !cp.isCompleted && cp.percentage > 0;
    if (filter === 'completed') return cp.isCompleted;
    if (filter === 'not-started') return cp.percentage === 0;
    return true;
  });

  const stats = {
    total: courseProgressList.length,
    completed: courseProgressList.filter(cp => cp.isCompleted).length,
    inProgress: courseProgressList.filter(cp => !cp.isCompleted && cp.percentage > 0).length,
    notStarted: courseProgressList.filter(cp => cp.percentage === 0).length
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit'] pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold text-white">Mi Aprendizaje</h1>
            <p className="text-slate-400 mt-2">Da seguimiento a tu progreso en todos tus cursos</p>
          </div>
          <Link
            to="/catalog"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-3 px-6 rounded-2xl text-sm transition-all"
          >
            Explorar cursos
          </Link>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-6 py-4 rounded-3xl mb-8">
            {error}
          </div>
        )}

        {/* Stats cards */}
        {(courseProgressList.length > 0 || studentDashboard) && (
          <div className={`grid gap-4 mb-8 ${
            studentDashboard ? 'grid-cols-2 md:grid-cols-5' : 'grid-cols-2 md:grid-cols-4'
          }`}>
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-3xl p-5 text-center">
              <div className="text-3xl font-bold text-white">{stats.total}</div>
              <div className="text-xs text-slate-400 mt-1">Total cursos</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-3xl p-5 text-center">
              <div className="text-3xl font-bold text-green-400">{stats.completed}</div>
              <div className="text-xs text-slate-400 mt-1">Completados</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-3xl p-5 text-center">
              <div className="text-3xl font-bold text-purple-400">{stats.inProgress}</div>
              <div className="text-xs text-slate-400 mt-1">En progreso</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-3xl p-5 text-center">
              <div className="text-3xl font-bold text-slate-400">{stats.notStarted}</div>
              <div className="text-xs text-slate-400 mt-1">Sin iniciar</div>
            </div>
            {studentDashboard && (
              <div className="bg-slate-800/80 border border-slate-700/50 rounded-3xl p-5 text-center">
                <div className="text-3xl font-bold text-amber-400">{studentDashboard.certificatesEarned}</div>
                <div className="text-xs text-slate-400 mt-1">Certificados</div>
              </div>
            )}
          </div>
        )}

        {/* Tabs */}
        <div className="flex items-center space-x-1 bg-slate-800/60 rounded-2xl p-1 mb-8 w-fit">
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'courses'
                ? 'bg-slate-700 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Cursos
          </button>
          <button
            onClick={() => setActiveTab('packages')}
            className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === 'packages'
                ? 'bg-slate-700 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Paquetes
          </button>
        </div>

        {/* Pending enrollments */}
        {pendingEnrollments.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-amber-400 mb-4 flex items-center gap-2">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Pagos Pendientes
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {pendingEnrollments.map((enrollment) => (
                <div key={enrollment.id} className="bg-slate-800/80 border border-slate-700/50 rounded-3xl overflow-hidden">
                  <div className="p-5">
                    <h3 className="font-semibold text-white mb-2">{enrollment.courseTitle}</h3>
                    <p className="text-sm text-slate-400 mb-3">Instructor: {enrollment.instructorName}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs bg-amber-500/10 border border-amber-500/20 text-amber-400 px-3 py-1 rounded-xl">
                        Pendiente de pago
                      </span>
                      <span className="text-sm font-semibold text-purple-400">
                        ${enrollment.amountPaid?.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Active courses tab */}
        {activeTab === 'courses' && (
          <>
            {courseProgressList.length === 0 && pendingEnrollments.length === 0 ? (
              <div className="bg-slate-800/80 border border-slate-700/50 rounded-5xl p-12 text-center">
                <div className="text-6xl mb-6">📚</div>
                <h2 className="text-2xl font-bold text-white mb-4">No tienes cursos inscritos</h2>
                <p className="text-slate-400 mb-8 max-w-md mx-auto">
                  Explora nuestro catálogo y encuentra el curso perfecto para ti
                </p>
                <Link
                  to="/catalog"
                  className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-4 px-10 rounded-2xl transition-all"
                >
                  Explorar cursos
                </Link>
              </div>
            ) : (
              <>
                {/* Filter buttons */}
                {courseProgressList.length > 0 && (
                  <div className="flex items-center space-x-2 mb-6">
                    {[
                      { key: 'all', label: 'Todos' },
                      { key: 'in-progress', label: 'En progreso' },
                      { key: 'completed', label: 'Completados' },
                      { key: 'not-started', label: 'Sin iniciar' }
                    ].map(f => (
                      <button
                        key={f.key}
                        onClick={() => setFilter(f.key)}
                        className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                          filter === f.key
                            ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                            : 'bg-slate-800 text-slate-400 border border-slate-700 hover:border-slate-600'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="space-y-3">
                  {filteredProgress.map(cp => (
                    <CourseProgressCard key={cp.courseId} courseProgress={cp} />
                  ))}
                </div>

                {/* Show enrollments without progress data */}
                {courseProgressList.length === 0 && activeEnrollments.length > 0 && (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {activeEnrollments.map((enrollment) => (
                      <Link
                        key={enrollment.id}
                        to={`/course/${enrollment.courseId}`}
                        className="block bg-slate-800/80 border border-slate-700/50 rounded-3xl overflow-hidden hover:border-purple-500/30 transition-all group"
                      >
                        <div className="h-40 bg-slate-700 overflow-hidden">
                          {enrollment.courseImageUrl ? (
                            <img src={enrollment.courseImageUrl} alt={enrollment.courseTitle} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-500">
                              <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="p-5">
                          <h3 className="font-semibold text-white mb-1 group-hover:text-purple-400 transition-colors">
                            {enrollment.courseTitle}
                          </h3>
                          <p className="text-sm text-slate-400 mb-3">{enrollment.instructorName}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs bg-purple-500/10 text-purple-400 px-3 py-1 rounded-xl">
                              {enrollment.originSource === 'Package' ? 'Paquete' : 'Individual'}
                            </span>
                            <span className="text-xs text-slate-500">
                              {new Date(enrollment.enrollmentDate).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* Packages tab */}
        {activeTab === 'packages' && (
          <>
            {packageIds.length === 0 ? (
              <div className="bg-slate-800/80 border border-slate-700/50 rounded-5xl p-12 text-center">
                <div className="text-6xl mb-6">📦</div>
                <h2 className="text-2xl font-bold text-white mb-4">No tienes paquetes inscritos</h2>
                <p className="text-slate-400 mb-8 max-w-md mx-auto">
                  Los paquetes agrupan varios cursos con descuento. Explora nuestros paquetes disponibles
                </p>
                <Link
                  to="/catalog"
                  className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-4 px-10 rounded-2xl transition-all"
                >
                  Explorar paquetes
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {packageIds.map(pkgId => (
                  <PackageProgressOverview key={pkgId} packageId={pkgId} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default MyCoursesPage;
