import { useNavigate } from 'react-router-dom';

const PaymentCancelPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center py-24 px-4">
      <div className="max-w-md w-full">
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-5xl p-8 text-center shadow-2xl">
          <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-yellow-500/30">
            <svg className="w-10 h-10 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Pago Cancelado</h2>
          <p className="text-slate-400 mb-6">
            Has cancelado el proceso de pago. Puedes intentarlo de nuevo cuando lo desees.
          </p>

          <div className="space-y-3">
            <button
              onClick={() => navigate(-1)}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-3 px-6 rounded-2xl transition"
            >
              Volver e intentar de nuevo
            </button>
            <button
              onClick={() => navigate('/catalog')}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-3 px-6 rounded-2xl border border-slate-700 transition"
            >
              Explorar otros cursos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancelPage;
