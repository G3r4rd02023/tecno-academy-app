import { Link } from 'react-router-dom';

export default function CertificateCard({ certificate }) {
  if (!certificate) return null;

  const {
    id,
    courseName,
    instructorName,
    issueDate,
    verificationCode,
    type,
    packageTitle
  } = certificate;

  const isPackage = type === 'Package';
  const title = isPackage ? packageTitle : courseName;

  return (
    <Link
      to={`/certificates/${id}`}
      className="block bg-slate-800/80 border border-slate-700/50 rounded-3xl overflow-hidden hover:border-purple-500/30 transition-all duration-200 group"
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/20 flex items-center justify-center flex-shrink-0">
            <svg className="h-7 w-7 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold truncate group-hover:text-purple-400 transition-colors">
              {title || 'Certificado'}
            </h3>
            <div className="flex items-center gap-3 mt-1 text-sm text-slate-400">
              <span>{instructorName}</span>
              <span className="w-1 h-1 rounded-full bg-slate-600" />
              <span>{new Date(issueDate).toLocaleDateString('es-ES')}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-700/50">
          <span className={`text-xs font-medium px-3 py-1 rounded-full ${
            isPackage
              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
              : 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
          }`}>
            {isPackage ? 'Paquete' : 'Curso'}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-500 font-mono">
              {verificationCode}
            </span>
            <svg className="h-4 w-4 text-purple-400 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
