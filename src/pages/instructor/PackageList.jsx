import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import packageService from '../../services/packageService';

const PackageList = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const response = await packageService.getMyPackages();
      const packageList = response.success ? response.data : response;
      setPackages(Array.isArray(packageList) ? packageList : []);
    } catch (err) {
      setError('Error al cargar los paquetes');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este paquete?')) {
      try {
        await packageService.delete(id);
        setPackages(packages.filter(p => p.id !== id));
      } catch (err) {
        alert('Error al eliminar el paquete');
      }
    }
  };

  const handlePublish = async (id) => {
    try {
      await packageService.publish(id);
      setPackages(packages.map(p => p.id === id ? { ...p, isPublished: true } : p));
    } catch (err) {
      const msg = err.response?.data || 'Error al publicar. Asegúrate de tener al menos 2 cursos.';
      alert(typeof msg === 'string' ? msg : 'Error al publicar');
    }
  };

  const handleUnpublish = async (id) => {
    if (window.confirm('¿Despublicar este paquete?')) {
      try {
        await packageService.unpublish(id);
        setPackages(packages.map(p => p.id === id ? { ...p, isPublished: false } : p));
      } catch (err) {
        alert('Error al despublicar');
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
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Mis Paquetes</h1>
            <p className="text-slate-400">Gestiona tus paquetes de cursos</p>
          </div>
          <Link
            to="/instructor/packages/create"
            className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-8 rounded-2xl transition-all flex items-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Nuevo Paquete</span>
          </Link>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-2xl mb-8">
            {error}
          </div>
        )}

        {packages.length === 0 ? (
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-5xl p-12 text-center border border-slate-800">
            <div className="text-6xl mb-6">📦</div>
            <h2 className="text-2xl font-bold text-white mb-4">No tienes paquetes aún</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">Crea tu primer paquete agrupando cursos con un precio especial.</p>
            <Link
              to="/instructor/packages/create"
              className="inline-block bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-8 rounded-2xl transition-all"
            >
              Crear Primer Paquete
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {packages.map(pkg => (
              <div key={pkg.id} className="bg-slate-900/50 backdrop-blur-xl rounded-4xl border border-slate-800 overflow-hidden group hover:border-purple-500/50 transition-all">
                <div className="aspect-video bg-slate-800 relative">
                  {pkg.imageUrl ? (
                    <img src={pkg.imageUrl} alt={pkg.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-700 text-4xl font-bold">
                      📦
                    </div>
                  )}
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      pkg.isPublished
                        ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                        : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
                    }`}>
                      {pkg.isPublished ? 'Publicado' : 'Borrador'}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{pkg.title}</h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">{pkg.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-white font-bold text-lg">${pkg.price}</span>
                      {pkg.totalOriginalPrice > pkg.price && (
                        <span className="text-slate-500 line-through text-sm">${pkg.totalOriginalPrice}</span>
                      )}
                    </div>
                    <span className="text-xs text-slate-500">{pkg.coursesCount} cursos</span>
                  </div>
                  <div className="flex items-center space-x-2 pt-4 border-t border-slate-800">
                    <button
                      onClick={() => navigate(`/instructor/packages/edit/${pkg.id}`)}
                      className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-2.5 px-4 rounded-xl text-sm transition-all"
                    >
                      Editar
                    </button>
                    {pkg.isPublished ? (
                      <button
                        onClick={() => handleUnpublish(pkg.id)}
                        className="bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 font-bold py-2.5 px-4 rounded-xl text-sm transition-all border border-yellow-500/50"
                      >
                        Despublicar
                      </button>
                    ) : (
                      <button
                        onClick={() => handlePublish(pkg.id)}
                        className="bg-green-500/20 hover:bg-green-500/30 text-green-400 font-bold py-2.5 px-4 rounded-xl text-sm transition-all border border-green-500/50"
                      >
                        Publicar
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(pkg.id)}
                      className="p-2.5 bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-xl transition-all border border-slate-700 hover:border-red-500/50"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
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

export default PackageList;