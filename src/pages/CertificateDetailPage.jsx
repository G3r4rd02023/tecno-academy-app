import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import certificateService from '../services/certificateService';

const CertificateDetailPage = () => {
  const { id } = useParams();
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    loadCertificate();
  }, [id]);

  const loadCertificate = async () => {
    try {
      const response = await certificateService.getCertificateById(id);
      const data = response.data?.success ? response.data.data : response.data;
      setCertificate(data);
    } catch (err) {
      setError('Certificado no encontrado');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const response = await certificateService.downloadCertificate(id);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = `certificado-${id}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Error downloading certificate:', err);
      alert('Error al descargar el certificado');
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500" />
      </div>
    );
  }

  if (error || !certificate) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center font-['Outfit']">
        <div className="text-center">
          <div className="text-6xl mb-6">🔍</div>
          <h2 className="text-2xl font-bold text-white mb-4">Certificado no encontrado</h2>
          <p className="text-slate-400 mb-8">{error}</p>
          <Link to="/certificates" className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-8 rounded-2xl transition-all">
            Mis certificados
          </Link>
        </div>
      </div>
    );
  }

  const isPackage = certificate.type === 'Package';

  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit'] pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-3 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-white transition-colors">Inicio</Link>
          <span>/</span>
          <Link to="/certificates" className="hover:text-white transition-colors">Mis Certificados</Link>
          <span>/</span>
          <span className="text-purple-400">Detalle</span>
        </div>

        {/* Vista previa del certificado */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 mb-8">
          <div className="p-10 md:p-16">
            {/* Header */}
            <div className="text-center mb-10">
              <h1 className="text-4xl font-bold text-purple-700 mb-2">TECNO ACADEMY</h1>
              <div className="w-24 h-1 bg-purple-600 mx-auto mb-4" />
              <h2 className="text-2xl font-semibold text-slate-800">CERTIFICADO DE FINALIZACIÓN</h2>
            </div>

            {/* Body */}
            <div className="text-center mb-10">
              <p className="text-lg text-slate-500 mb-2">Otorgado a</p>
              <p className="text-4xl font-bold text-slate-900 mb-6">{certificate.userName}</p>
              <p className="text-lg text-slate-500 mb-2">
                Por haber completado exitosamente el {isPackage ? 'paquete' : 'curso'}:
              </p>
              <p className="text-2xl font-bold text-purple-700 mb-6">
                {isPackage ? certificate.packageTitle : certificate.courseName}
              </p>
              {certificate.instructorName && (
                <p className="text-slate-500">
                  Instructor: <span className="font-semibold text-slate-700">{certificate.instructorName}</span>
                </p>
              )}
              <p className="text-slate-500 mt-2">
                Fecha de emisión:{' '}
                <span className="font-semibold text-slate-700">
                  {new Date(certificate.issueDate).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </p>
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 pt-6 text-center">
              <p className="text-xs text-slate-400 font-mono tracking-wider">
                Código de verificación: {certificate.verificationCode}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Verifique este certificado en tecnoacademy.com/verify
              </p>
            </div>
          </div>
        </div>

        {/* Acciones */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-4 px-10 rounded-2xl transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {downloading ? (
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            )}
            {downloading ? 'Descargando...' : 'Descargar PDF'}
          </button>
          <Link
            to="/certificates"
            className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-4 px-8 rounded-2xl border border-slate-700 transition-all"
          >
            Volver
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CertificateDetailPage;
