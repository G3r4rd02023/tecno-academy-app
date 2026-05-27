import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import packageService from '../services/packageService';
import { useAuth } from '../context/AuthContext';

const PackageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    fetchPackage();
  }, [id]);

  const fetchPackage = async () => {
    try {
      const data = await packageService.getById(id);
      const packageData = data.success ? data.data : data;
      setPkg(packageData);
    } catch (err) {
      setError('Error al cargar el paquete');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login', { state: { from: `/package/${id}` } });
      return;
    }

    // For paid packages, redirect to checkout
    if (pkg && pkg.price > 0) {
      navigate(`/checkout?packageId=${id}`);
      return;
    }

    // Free package - enroll directly
    setEnrolling(true);
    try {
      await packageService.enroll(id);
      alert('¡Inscripción exitosa en todos los cursos del paquete!');
    } catch (err) {
      const msg = err.response?.data || 'Error al inscribirse';
      alert(typeof msg === 'string' ? msg : 'Error al inscribirse');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center font-['Outfit']">
      <div className="text-center">
        <div className="text-6xl mb-6">📦</div>
        <h2 className="text-2xl font-bold text-white mb-4">Paquete no encontrado</h2>
        <p className="text-slate-400 mb-8">{error}</p>
        <Link to="/catalog" className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-8 rounded-2xl transition-all">
          Ver catálogo
        </Link>
      </div>
    </div>
  );

  const totalOriginalPrice = pkg?.courses?.reduce((sum, c) => sum + (c.price || 0), 0) || 0;
  const savings = totalOriginalPrice - pkg.price;

  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit'] pt-24 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-3 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-white transition-colors">Inicio</Link>
          <span>/</span>
          <Link to="/catalog" className="hover:text-white transition-colors">Catálogo</Link>
          <span>/</span>
          <span className="text-purple-400">{pkg?.title}</span>
        </div>

        {/* Hero del paquete */}
        <div className="bg-slate-900/50 backdrop-blur-2xl rounded-5xl border border-slate-800 overflow-hidden shadow-2xl mb-10">
          <div className="grid md:grid-cols-2">
            <div className="p-10 flex flex-col justify-center">
              <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full text-blue-400 text-xs font-semibold tracking-wider uppercase mb-6 w-fit">
                <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse"></span>
                <span>Paquete</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">{pkg?.title}</h1>
              <p className="text-lg text-slate-400 leading-relaxed mb-8">{pkg?.description}</p>

              {/* Pricing */}
              <div className="space-y-3 mb-8">
                {totalOriginalPrice > pkg.price && (
                  <div className="flex items-center space-x-3">
                    <span className="text-slate-500 line-through text-xl">${totalOriginalPrice.toFixed(2)}</span>
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-bold border border-green-500/50">
                      Ahorra ${(totalOriginalPrice - pkg.price).toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex items-center space-x-6">
                  <span className="text-4xl font-bold text-white">
                    ${pkg?.price?.toFixed(2) || '0.00'}
                  </span>
                  <button
                    onClick={handleEnroll}
                    disabled={enrolling}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-4 px-10 rounded-2xl text-lg shadow-lg shadow-purple-500/25 transition-all active:scale-[0.98] disabled:opacity-50"
                  >
                    {enrolling ? 'Inscribiendo...' : pkg.price > 0 ? `Comprar Paquete` : 'Inscribirme Gratis'}
                  </button>
                </div>
              </div>

              <div className="flex items-center space-x-6 text-sm text-slate-400">
                <span>{pkg?.coursesCount} cursos incluidos</span>
                <span>•</span>
                <span>Instructor: {pkg?.instructorName}</span>
              </div>
            </div>
            <div className="relative min-h-75 bg-slate-800">
              {pkg?.imageUrl ? (
                <img src={pkg.imageUrl} alt={pkg.title} className="w-full h-full absolute inset-0 object-cover" />
              ) : (
                <div className="w-full h-full absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">📦</div>
                    <p className="text-slate-600 font-bold">Paquete</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-slate-950/80 md:block hidden"></div>
            </div>
          </div>
        </div>

        {/* Cursos incluidos */}
        <div className="bg-slate-900/50 backdrop-blur-xl rounded-5xl border border-slate-800 p-10 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-2">Cursos Incluidos</h2>
          <p className="text-slate-400 mb-10">{pkg?.courses?.length || 0} cursos en este paquete</p>

          {pkg?.courses?.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">📝</div>
              <p className="text-slate-500">Este paquete aún no tiene cursos asignados.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {pkg?.courses?.map((course, idx) => (
                <Link
                  key={course.id}
                  to={`/course/${course.id}`}
                  className="bg-slate-800/30 rounded-3xl border border-slate-700/50 overflow-hidden group hover:border-purple-500/50 transition-all hover:-translate-y-1 block"
                >
                  <div className="aspect-video bg-slate-800 relative">
                    {course.imageUrl ? (
                      <img src={course.imageUrl} alt={course.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-700 text-4xl font-bold">
                        {course.title?.charAt(0) || '?'}
                      </div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="w-8 h-8 bg-purple-500/90 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                        {idx + 1}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{course.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2">{course.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-white font-bold">${course.price}</span>
                      <span className="text-slate-500 text-sm">{course.modulesCount} módulos</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* CTA Final */}
        <div className="mt-10 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-5xl border border-purple-500/20 p-10 text-center shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-4">¿Listo para empezar?</h2>
          <p className="text-slate-400 mb-8 max-w-lg mx-auto">
            Obtén acceso a todos los cursos del paquete con un solo pago y ahorra comparado con la compra individual.
          </p>
          <button
            onClick={handleEnroll}
            disabled={enrolling}
            className="bg-white text-slate-900 font-bold py-4 px-12 rounded-2xl text-lg hover:bg-slate-100 transition-all active:scale-[0.98] shadow-lg shadow-white/10 disabled:opacity-50"
          >
            {enrolling ? 'Inscribiendo...' : pkg?.price > 0 ? `Comprar por $${pkg?.price?.toFixed(2)}` : 'Inscribirme Gratis'}
          </button>
          {savings > 0 && (
            <p className="text-green-400 text-sm mt-4 font-bold">
              ¡Ahorras ${savings.toFixed(2)} comparado con la compra individual!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PackageDetail;