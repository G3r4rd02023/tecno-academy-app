import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import courseService from '../services/courseService';
import packageService from '../services/packageService';

const Catalog = () => {
  const [courses, setCourses] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const courseResponse = await courseService.getAll();
      const courseList = courseResponse.success ? courseResponse.data : courseResponse;
      setCourses(Array.isArray(courseList) ? courseList.filter(c => c.isPublished) : []);

      const packageResponse = await packageService.getAll();
      const packageList = packageResponse.success ? packageResponse.data : packageResponse;
      setPackages(Array.isArray(packageList) ? packageList : []);
    } catch (err) {
      console.error('Error cargando catálogo:', err);
      setError('Error al cargar el catálogo');
    } finally {
      setLoading(false);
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
        <div className="flex items-center space-x-4 mb-10">
          <Link to="/" className="p-2 bg-slate-900 rounded-xl border border-slate-800 text-slate-400 hover:text-white transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Catálogo</h1>
            <p className="text-slate-400">Explora nuestros cursos y paquetes disponibles</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-2xl mb-8">
            {error}
          </div>
        )}

        {/* Paquetes */}
        {packages.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
              <span className="text-3xl">📦</span>
              <span>Paquetes de Cursos</span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {packages.map(pkg => (
                <Link to={`/package/${pkg.id}`} key={pkg.id} className="bg-slate-900/50 backdrop-blur-xl rounded-4xl border border-blue-500/30 overflow-hidden group hover:border-blue-500/50 transition-all hover:-translate-y-2 block">
                  <div className="aspect-video bg-slate-800 relative">
                    {pkg.imageUrl ? (
                      <img src={pkg.imageUrl} alt={pkg.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-700 text-4xl font-bold">
                        📦
                      </div>
                    )}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-400 border border-blue-500/50">
                        Paquete
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{pkg.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2 h-10">{pkg.description}</p>
                    <div className="flex items-center space-x-2 mb-4">
                      {pkg.totalOriginalPrice > pkg.price && (
                        <span className="text-slate-500 line-through text-sm">${pkg.totalOriginalPrice}</span>
                      )}
                      <span className="text-white font-bold text-lg">${pkg.price}</span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                      <span className="text-slate-500 text-sm">{pkg.coursesCount} cursos</span>
                      {pkg.savingsAmount > 0 && (
                        <span className="text-green-400 text-xs font-bold">Ahorra ${pkg.savingsAmount.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Cursos */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
            <span className="text-3xl">📚</span>
            <span>Cursos</span>
          </h2>

          {courses.length === 0 ? (
            <div className="bg-slate-900/50 backdrop-blur-xl rounded-5xl p-12 text-center border border-slate-800">
              <div className="text-6xl mb-6">📚</div>
              <h2 className="text-2xl font-bold text-white mb-4">No hay cursos disponibles aún</h2>
              <p className="text-slate-400 mb-8 max-w-md mx-auto">Pronto tendremos cursos listos para ti. ¡Vuelve pronto!</p>
              <Link
                to="/"
                className="inline-block bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-2xl border border-slate-700 transition-all"
              >
                Volver al inicio
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map(course => (
                <Link to={`/course/${course.id}`} key={course.id} className="bg-slate-900/50 backdrop-blur-xl rounded-4xl border border-slate-800 overflow-hidden group hover:border-purple-500/50 transition-all hover:-translate-y-2 block">
                  <div className="aspect-video bg-slate-800 relative">
                    {course.imageUrl ? (
                      <img src={course.imageUrl} alt={course.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-700 text-4xl font-bold">
                        {course.title?.charAt(0) || '?'}
                      </div>
                    )}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-500/20 text-purple-400 border border-purple-500/50">
                        {course.category || 'Curso'}
                      </span>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{course.title}</h3>
                    <p className="text-slate-400 text-sm mb-6 line-clamp-2 h-10">{course.description}</p>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                      <span className="text-white font-bold text-lg">${course.price ?? 'Gratis'}</span>
                      <span className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-2.5 px-6 rounded-xl text-sm transition-all active:scale-95 inline-block">
                        Inscribirme
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Catalog;
