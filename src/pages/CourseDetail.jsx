import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import courseService from '../services/courseService';
import enrollmentService from '../services/enrollmentService';
import { getEmbedUrl } from '../utils/videoUtils';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../hooks/useProgress';
import ProgressBar from '../components/progress/ProgressBar';
import LessonCompleteButton from '../components/progress/LessonCompleteButton';
import certificateService from '../services/certificateService';
import ForumTab from '../components/forum/ForumTab';

// Función para renderizar texto con URLs clickeables y saltos de línea
const renderContent = (text) => {
  if (!text) return null;
  const urlRegex = /(https?:\/\/[^\s<]+[^\s<.,;:!?])/g;
  const lines = text.split('\n');
  
  return lines.map((line, lineIdx) => {
    const parts = line.split(urlRegex);
    return (
      <span key={lineIdx}>
        {lineIdx > 0 && <br />}
        {parts.map((part, i) => {
          if (part.match(urlRegex)) {
            return (
              <a
                key={`${lineIdx}-${i}`}
                href={part}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 underline underline-offset-2 transition-colors"
              >
                {part}
              </a>
            );
          }
          return <span key={`${lineIdx}-${i}`}>{part}</span>;
        })}
      </span>
    );
  });
};

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [expandedModules, setExpandedModules] = useState({});
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [generatingCert, setGeneratingCert] = useState(false);
  const [activeTab, setActiveTab] = useState('content');

  const progress = useProgress(isEnrolled ? Number(id) : null);

  useEffect(() => {
    fetchCourseData();
  }, [id]);

  useEffect(() => {
    // Check if coming from payment success
    const params = new URLSearchParams(window.location.search);
    if (params.get('payment_success') === 'true') {
      // Refresh course data to get updated enrollment status
      setTimeout(() => {
        fetchCourseData();
      }, 1000);
      // Clean URL
      window.history.replaceState({}, document.title, `/course/${id}`);
    }
  }, [id]);

  const handleRefreshEnrollment = () => {
    fetchCourseData();
    alert('Estado de inscripción actualizado');
  };

  const fetchCourseData = async () => {
    try {
      const data = await enrollmentService.getCoursePublicDetail(id);
      const courseRaw = data.success ? data.data : data;
      console.log('Course data:', courseRaw);
      console.log('isEnrolled from API:', courseRaw.isEnrolled);
      setCourse(courseRaw);
      setModules(courseRaw.modules || []);
      setIsEnrolled(courseRaw.isEnrolled || false);
      
      // Expand first module by default
      if (courseRaw.modules && courseRaw.modules.length > 0) {
        setExpandedModules({ [courseRaw.modules[0].id]: true });
      }
    } catch (err) {
      console.error('Error cargando curso:', err);
      setError('Error al cargar la información del curso');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login', { state: { from: `/course/${id}` } });
      return;
    }

    // For paid courses, redirect to checkout
    if (course && course.price > 0) {
      navigate(`/checkout?courseId=${id}`);
      return;
    }

    // Free course - enroll directly
    setEnrolling(true);
    try {
      await enrollmentService.enroll(id);
      setIsEnrolled(true);
      alert('¡Inscripción exitosa!');
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Error al inscribirse';
      alert(typeof msg === 'string' ? msg : 'Error al inscribirse');
    } finally {
      setEnrolling(false);
    }
  };

  const toggleModule = (moduleId) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  };

  const selectLesson = (lesson) => {
    setSelectedLesson(lesson);
    progress.trackView(lesson.id);
    setTimeout(() => {
      document.getElementById('lesson-content')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleGenerateCertificate = async () => {
    setGeneratingCert(true);
    try {
      const response = await certificateService.generateCourseCertificate(id);
      const data = response.data?.success ? response.data.data : response.data;
      if (data?.id) {
        navigate(`/certificates/${data.id}`);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Error al generar certificado';
      alert(msg);
    } finally {
      setGeneratingCert(false);
    }
  };

  useEffect(() => {
    if (progress.isCompleted && isEnrolled) {
      setShowCompletionModal(true);
    }
  }, [progress.isCompleted, isEnrolled]);

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center font-['Outfit']">
      <div className="text-center">
        <div className="text-6xl mb-6">😕</div>
        <h2 className="text-2xl font-bold text-white mb-4">Curso no encontrado</h2>
        <p className="text-slate-400 mb-8">{error}</p>
        <Link to="/catalog" className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-8 rounded-2xl transition-all">
          Ver catálogo
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit'] pt-24 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-3 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-white transition-colors">Inicio</Link>
          <span>/</span>
          <Link to="/catalog" className="hover:text-white transition-colors">Catálogo</Link>
          <span>/</span>
          <span className="text-purple-400">{course?.title}</span>
        </div>

        {/* Hero del curso */}
        <div className="bg-slate-900/50 backdrop-blur-2xl rounded-5xl border border-slate-800 overflow-hidden shadow-2xl mb-10">
          <div className="grid md:grid-cols-2">
            <div className="p-10 flex flex-col justify-center">
              <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 px-4 py-1.5 rounded-full text-purple-400 text-xs font-semibold tracking-wider uppercase mb-6 w-fit">
                <span className="flex h-2 w-2 rounded-full bg-purple-400 animate-pulse"></span>
                <span>{course?.category || 'Curso'}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">{course?.title}</h1>
              <p className="text-lg text-slate-400 leading-relaxed mb-8">{course?.description}</p>
              <div className="flex items-center space-x-6">
                <span className="text-4xl font-bold text-white">
                  {course?.price > 0 ? `$${course?.price}` : 'Gratis'}
                </span>
                {isEnrolled ? (
                  <span className="bg-green-500/20 border border-green-500/50 text-green-400 font-bold py-4 px-8 rounded-2xl">
                    ✓ Inscrito
                  </span>
                ) : (
                  <button 
                    onClick={handleEnroll}
                    disabled={enrolling}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-4 px-10 rounded-2xl text-lg shadow-lg shadow-purple-500/25 transition-all active:scale-[0.98] disabled:opacity-50"
                  >
                    {enrolling ? 'Inscribiendo...' : course?.price > 0 ? `Inscribirme por $${course?.price}` : 'Comenzar gratis'}
                  </button>
                )}
              </div>
            </div>
            <div className="relative min-h-75 bg-slate-800">
              {course?.imageUrl ? (
                <img src={course.imageUrl} alt={course.title} className="w-full h-full absolute inset-0 object-cover" />
              ) : (
                <div className="w-full h-full absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">📖</div>
                    <p className="text-slate-600 font-bold">{course?.title?.charAt(0) || '?'}</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-slate-950/80 md:block hidden"></div>
            </div>
          </div>
        </div>

        {/* Tabs de navegación (Foro / Contenido) */}
        {(isEnrolled || course?.instructorId === user?.id) && (
          <div className="flex items-center gap-1 mb-8 bg-slate-900/30 rounded-2xl border border-slate-800 p-1.5 w-fit">
            <button
              onClick={() => setActiveTab('content')}
              className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                activeTab === 'content'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <span className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Contenido
              </span>
            </button>
            <button
              onClick={() => setActiveTab('forum')}
              className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                activeTab === 'forum'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <span className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Foro
              </span>
            </button>
          </div>
        )}

        {/* Tab: Contenido */}
        {activeTab === 'content' && (
        <>
        {/* Contenido de la lección seleccionada (RF-013, RF-014, RF-015) */}
        {selectedLesson && isEnrolled && (
          <div id="lesson-content" className="bg-slate-900/50 backdrop-blur-xl rounded-5xl border border-slate-800 p-10 shadow-2xl mb-10">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white">{selectedLesson.title}</h2>
                <span className="text-sm text-slate-500">
                  {selectedLesson.contentType === 1 ? '🎬 Video' : selectedLesson.contentType === 2 ? '💻 Código' : '📝 Texto'}
                </span>
              </div>
              <button 
                onClick={() => setSelectedLesson(null)}
                className="p-2 bg-slate-800 text-slate-400 hover:text-white rounded-xl border border-slate-700 transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Reproductor de video (RF-013) */}
            {selectedLesson.videoUrl && (
              <div className="rounded-2xl overflow-hidden border border-slate-700 aspect-video bg-slate-900 mb-6">
                <iframe 
                  src={getEmbedUrl(selectedLesson.videoUrl)} 
                  className="w-full h-full" 
                  allowFullScreen 
                  title={selectedLesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                ></iframe>
              </div>
            )}

            {/* Contenido de texto/enlaces (RF-014, RF-015) */}
            {selectedLesson.content && (
              <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6">
                <div className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {renderContent(selectedLesson.content)}
                </div>
              </div>
            )}

            {!selectedLesson.videoUrl && !selectedLesson.content && (
              <div className="text-center py-8 text-slate-500">
                <p>Esta lección aún no tiene contenido disponible.</p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between">
              <LessonCompleteButton
                lessonId={selectedLesson.id}
                isCompleted={progress.isLessonCompleted(selectedLesson.id)}
                onComplete={progress.markComplete}
                onIncomplete={progress.markIncomplete}
              />
              {!progress.loading && (
                <span className="text-xs text-slate-500">
                  {progress.completedLessons} de {progress.totalLessons} lecciones completadas
                </span>
              )}
            </div>
          </div>
        )}

        {/* Temario del curso */}
        <div className="bg-slate-900/50 backdrop-blur-xl rounded-5xl border border-slate-800 p-10 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Contenido del Curso</h2>
              <p className="text-slate-400 mb-0">
                {modules.length} {modules.length === 1 ? 'módulo' : 'módulos'} · {modules.reduce((acc, m) => acc + (m.lessons?.length || 0), 0)} lecciones
              </p>
            </div>
                <div className="flex items-center gap-3">
                  {user && (
                    <button
                      onClick={handleRefreshEnrollment}
                      className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-xl transition text-sm"
                      title="Refrescar estado de inscripción"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      <span>Refrescar</span>
                    </button>
                  )}
                  {isEnrolled && !progress.loading && progress.completionPercentage > 0 && (
                    <div className="w-48">
                      <ProgressBar percentage={progress.completionPercentage} size="sm" />
                    </div>
                  )}
                </div>
          </div>
          <div className="mb-4 text-xs">
            {user ? (
              <span className={isEnrolled ? "text-green-400" : "text-slate-500"}>
                Estado: {isEnrolled ? '✓ Inscrito y activo' : '✗ No inscrito'}
              </span>
            ) : (
              <span className="text-slate-500">Inicia sesión para ver tu estado de inscripción</span>
            )}
          </div>

          {modules.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">📝</div>
              <p className="text-slate-500">Este curso aún no tiene contenido publicado.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {modules.map((mod, idx) => (
                <div key={mod.id} className="bg-slate-800/30 rounded-3xl border border-slate-700/50 overflow-hidden">
                  <button 
                    onClick={() => toggleModule(mod.id)}
                    className="w-full p-6 flex items-center justify-between hover:bg-slate-700/20 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <span className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center text-sm font-bold text-purple-400">
                        {idx + 1}
                      </span>
                      <div className="text-left">
                        <h3 className="text-xl font-bold text-white">{mod.title}</h3>
                        <p className="text-sm text-slate-500">{mod.lessons?.length || 0} lecciones</p>
                      </div>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 text-slate-500 transition-transform ${expandedModules[mod.id] ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {expandedModules[mod.id] && (
                    <div className="border-t border-slate-700/50">
                      {mod.lessons?.map((lesson, lIdx) => (
                        <button 
                          key={lesson.id}
                          onClick={() => isEnrolled && selectLesson(lesson)}
                          className={`w-full flex items-center justify-between px-6 py-4 transition-colors border-b border-slate-700/30 last:border-b-0 ${
                            isEnrolled 
                              ? 'hover:bg-slate-700/20 cursor-pointer' 
                              : 'cursor-not-allowed opacity-60'
                          } ${selectedLesson?.id === lesson.id ? 'bg-purple-500/10 border-l-2 border-l-purple-500' : ''}`}
                        >
                          <div className="flex items-center space-x-4">
                            <span className="w-7 h-7 bg-slate-700/50 rounded-lg flex items-center justify-center text-xs font-bold text-slate-400">
                              {lIdx + 1}
                            </span>
                            <div className="flex items-center space-x-3">
                              {lesson.videoUrl ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                </svg>
                              ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                              )}
                              <span className="text-slate-300">{lesson.title}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                              <span className="text-xs text-slate-600">
                                {lesson.videoUrl ? '🎬 Video' : '📝 Texto'}
                              </span>
                              {isEnrolled && progress.isLessonCompleted(lesson.id) ? (
                                <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              ) : isEnrolled ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                              ) : null}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        </>
        )}

        {/* Tab: Foro */}
        {activeTab === 'forum' && (isEnrolled || course?.instructorId === user?.id) && (
          <ForumTab courseId={Number(id)} isInstructor={course?.instructorId === user?.id} />
        )}

        {/* Modal de completitud con certificado (RF-042, RF-044) */}
        {showCompletionModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="bg-slate-900 border border-slate-700 rounded-5xl p-10 max-w-md mx-4 text-center shadow-2xl animate-bounce-in">
              <div className="text-6xl mb-6">🎉</div>
              <h2 className="text-3xl font-bold text-white mb-4">¡Felicidades!</h2>
              <p className="text-slate-400 mb-2 text-lg">
                Has completado <span className="text-purple-400 font-semibold">{course?.title}</span>
              </p>
              <p className="text-slate-500 mb-6">
                Todas las lecciones han sido marcadas como completadas.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleGenerateCertificate}
                  disabled={generatingCert}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-3 px-8 rounded-2xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {generatingCert ? (
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  )}
                  {generatingCert ? 'Generando...' : 'Obtener mi certificado'}
                </button>
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => setShowCompletionModal(false)}
                    className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2.5 px-6 rounded-2xl transition-all text-sm"
                  >
                    Seguir viendo
                  </button>
                  <Link
                    to="/my-courses"
                    className="text-purple-400 hover:text-purple-300 font-semibold py-2.5 px-6 rounded-2xl border border-slate-700 hover:border-purple-500/30 transition-all text-sm"
                  >
                    Ir a mis cursos
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CTA Final */}
        {!isEnrolled && (
          <div className="mt-10 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-5xl border border-purple-500/20 p-10 text-center shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-4">¿Listo para empezar?</h2>
            <p className="text-slate-400 mb-8 max-w-lg mx-auto">
              Únete a {course?.title} y comienza a aprender hoy mismo con proyectos reales y mentores expertos.
            </p>
            <button 
              onClick={handleEnroll}
              disabled={enrolling}
              className="bg-white text-slate-900 font-bold py-4 px-12 rounded-2xl text-lg hover:bg-slate-100 transition-all active:scale-[0.98] shadow-lg shadow-white/10 disabled:opacity-50"
            >
              {enrolling ? 'Inscribiendo...' : course?.price > 0 ? `Inscribirme por $${course?.price}` : 'Comenzar gratis'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseDetail;