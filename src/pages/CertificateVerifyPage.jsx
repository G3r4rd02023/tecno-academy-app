import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import certificateService from '../services/certificateService';

const CertificateVerifyPage = () => {
  const { code: urlCode } = useParams();
  const [code, setCode] = useState(urlCode || '');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const response = await certificateService.verifyCertificate(code.trim());
      const data = response.data?.success ? response.data.data : response.data;
      setResult(data);
    } catch (err) {
      setResult({ isValid: false });
    } finally {
      setLoading(false);
    }
  };

  // Auto-verify if code from URL
  if (urlCode && !searched) {
    handleVerify(new Event('submit'));
  }

  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit'] pt-24 pb-12 px-6">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">🛡️</div>
          <h1 className="text-3xl font-bold text-white mb-3">Verificar Certificado</h1>
          <p className="text-slate-400">
            Ingresa el código de verificación único del certificado para confirmar su autenticidad.
          </p>
        </div>

        <form onSubmit={handleVerify} className="bg-slate-800/80 border border-slate-700/50 rounded-3xl p-6 mb-6">
          <div className="flex gap-3">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Ej: A1B2C3D4E5F6"
              className="flex-1 bg-slate-900 text-white border border-slate-600 rounded-2xl px-5 py-3 text-lg font-mono tracking-widest uppercase outline-none focus:border-purple-500 transition-all placeholder:text-slate-600 placeholder:tracking-normal placeholder:font-normal"
              maxLength={12}
            />
            <button
              type="submit"
              disabled={loading || !code.trim()}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold px-6 rounded-2xl transition-all disabled:opacity-50 flex items-center"
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : 'Verificar'}
            </button>
          </div>
        </form>

        {/* Resultado */}
        {searched && result && (
          <div className={`rounded-3xl p-8 text-center border ${
            result.isValid
              ? 'bg-green-500/10 border-green-500/20'
              : 'bg-red-500/10 border-red-500/20'
          }`}>
            {result.isValid ? (
              <>
                <div className="text-5xl mb-4">✅</div>
                <h2 className="text-2xl font-bold text-green-400 mb-4">Certificado Válido</h2>
                <div className="space-y-2 text-slate-300">
                  <p><span className="text-slate-400">Alumno:</span> <span className="font-semibold text-white">{result.userName}</span></p>
                  <p><span className="text-slate-400">Curso:</span> <span className="font-semibold text-white">{result.courseName}</span></p>
                  {result.instructorName && (
                    <p><span className="text-slate-400">Instructor:</span> <span className="font-semibold text-white">{result.instructorName}</span></p>
                  )}
                  <p><span className="text-slate-400">Fecha:</span> <span className="font-semibold text-white">
                    {new Date(result.issueDate).toLocaleDateString('es-ES', {
                      year: 'numeric', month: 'long', day: 'numeric'
                    })}
                  </span></p>
                  {result.type && (
                    <p><span className="text-slate-400">Tipo:</span> <span className="font-semibold text-white">
                      {result.type === 'Package' ? 'Paquete' : 'Curso'}
                    </span></p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="text-5xl mb-4">❌</div>
                <h2 className="text-2xl font-bold text-red-400 mb-2">Certificado No Válido</h2>
                <p className="text-slate-400">
                  No se encontró ningún certificado con el código ingresado. Verifica que el código sea correcto.
                </p>
              </>
            )}
          </div>
        )}

        <div className="text-center mt-6">
          <Link to="/" className="text-purple-400 hover:text-purple-300 text-sm transition-colors">
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CertificateVerifyPage;
