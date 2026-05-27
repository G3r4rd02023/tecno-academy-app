import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import courseService from '../../services/courseService';

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await courseService.getMyCourses();
      
      // Con el nuevo interceptor, ya debería ser un array o un objeto { success, data }
      let courseList = response.success ? response.data : response;
      
      // Si el instructor no tiene cursos aún, mostramos todos por ahora (opcional)
      if (!Array.isArray(courseList) || courseList.length === 0) {
        const allResponse = await courseService.getAll();
        courseList = allResponse.success ? allResponse.data : allResponse;
      }

      setCourses(Array.isArray(courseList) ? courseList : []);
    } catch (err) {
      console.error('Error cargando cursos:', err);
      setError('Error al cargar la lista de cursos');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este curso?')) {
      try {
        await courseService.delete(id);
        setCourses(courses.filter(c => c.id !== id));
      } catch (err) {
        alert('Error al eliminar el curso');
      }
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit'] pt-24 pb-12 px-6">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center space-x-4">
            <button onClick={() => navigate('/')} className="p-2 bg-slate-900 rounded-xl border border-slate-800 text-slate-400 hover:text-white transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Mis Cursos</h1>
              <p className="text-slate-400">Gestiona y crea contenido para tus estudiantes</p>
            </div>
          </div>
          <Link 
            to="/instructor/courses/create"
            className="bg-linear-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-3 px-8 rounded-2xl shadow-lg shadow-purple-500/20 transition-all active:scale-95 flex items-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Crear Nuevo Curso</span>
          </Link>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-2xl mb-8">
            {error}
          </div>
        )}

        {courses.length === 0 ? (
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-5xl p-12 text-center border border-slate-800">
            <div className="text-6xl mb-6">📚</div>
            <h2 className="text-2xl font-bold text-white mb-4">Aún no tienes cursos</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">Comienza a compartir tu conocimiento hoy mismo creando tu primer curso.</p>
            <Link 
              to="/instructor/courses/create"
              className="inline-block bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-2xl border border-slate-700 transition-all"
            >
              Empezar ahora
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map(course => (
              <div key={course.id} className="bg-slate-900/50 backdrop-blur-xl rounded-4xl border border-slate-800 overflow-hidden group hover:border-purple-500/50 transition-all hover:-translate-y-2">
                <div className="aspect-video bg-slate-800 relative">
                  {course.imageUrl ? (
                    <img src={course.imageUrl} alt={course.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-700 text-4xl font-bold">
                      {course.title.charAt(0)}
                    </div>
                  )}
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      course.isPublished ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
                    }`}>
                      {course.isPublished ? 'Publicado' : 'Borrador'}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{course.title}</h3>
                  <p className="text-slate-400 text-sm mb-6 line-clamp-2 h-10">{course.description}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                    <div className="flex space-x-2">
                      <Link 
                        to={`/instructor/courses/edit/${course.id}`}
                        className="p-2.5 bg-slate-800 hover:bg-purple-600/20 hover:text-purple-400 rounded-xl transition-all border border-slate-700"
                        title="Editar Curso"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </Link>
                      <button 
                        onClick={() => handleDelete(course.id)}
                        className="p-2.5 bg-slate-800 hover:bg-red-600/20 hover:text-red-400 rounded-xl transition-all border border-slate-700"
                        title="Eliminar Curso"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    <span className="text-white font-bold text-lg">${course.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseList;
