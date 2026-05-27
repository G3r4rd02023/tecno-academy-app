import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import certificateService from '../services/certificateService';
import CertificateCard from '../components/certificates/CertificateCard';

const CertificatesPage = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadCertificates();
  }, []);

  const loadCertificates = async () => {
    try {
      const response = await certificateService.getMyCertificates();
      const data = response.data?.success ? response.data.data : response.data;
      setCertificates(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error loading certificates:', err);
      setError('Error al cargar certificados');
    } finally {
      setLoading(false);
    }
  };

  const filteredCerts = certificates.filter(c => {
    if (filter === 'course') return c.type === 'Course';
    if (filter === 'package') return c.type === 'Package';
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit'] pt-24 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold text-white">Mis Certificados</h1>
            <p className="text-slate-400 mt-2">
              {certificates.length > 0
                ? `Tienes ${certificates.length} certificado${certificates.length !== 1 ? 's' : ''} emitido${certificates.length !== 1 ? 's' : ''}`
                : 'Tus certificados aparecerán aquí al completar cursos'}
            </p>
          </div>
          <Link
            to="/my-courses"
            className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-3 px-6 rounded-2xl text-sm border border-slate-700 transition-all"
          >
            Mis Cursos
          </Link>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-6 py-4 rounded-3xl mb-8">{error}</div>
        )}

        {/* Filtros */}
        {certificates.length > 0 && (
          <div className="flex items-center space-x-2 mb-6">
            {[
              { key: 'all', label: 'Todos' },
              { key: 'course', label: 'Cursos' },
              { key: 'package', label: 'Paquetes' }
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

        {filteredCerts.length === 0 ? (
          <div className="bg-slate-800/80 border border-slate-700/50 rounded-5xl p-16 text-center">
            <div className="text-7xl mb-6">🏆</div>
            <h2 className="text-2xl font-bold text-white mb-4">
              {certificates.length === 0 ? 'Aún no tienes certificados' : 'No hay certificados en esta categoría'}
            </h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">
              Completa un curso y obtén tu certificado de finalización con código de verificación único.
            </p>
            <Link
              to="/catalog"
              className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-4 px-10 rounded-2xl transition-all"
            >
              Explorar cursos
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map(cert => (
              <CertificateCard key={cert.id} certificate={cert} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CertificatesPage;
