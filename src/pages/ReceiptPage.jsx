import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import paymentService from '../services/paymentService';

const ReceiptPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPayment = async () => {
      try {
        const data = await paymentService.getPaymentById(parseInt(id));
        setPayment(data);
      } catch (err) {
        setError('Error al cargar el comprobante');
      } finally {
        setLoading(false);
      }
    };

    loadPayment();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (error || !payment) {
    return (
      <div className="flex items-center justify-center py-24 px-4">
        <div className="max-w-md w-full bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-5xl p-8 text-center shadow-2xl">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/30">
            <svg className="w-10 h-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Error</h2>
          <p className="text-slate-400 mb-6">{error || 'Comprobante no encontrado'}</p>
          <button
            onClick={() => navigate('/my-courses')}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-3 px-6 rounded-2xl transition"
          >
            Volver a mis cursos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-5xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Comprobante de Pago</h1>
            <p className="text-slate-500">Tecno Academy</p>
          </div>

          <div className="border-t border-b border-slate-800 py-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-slate-400">Estado del pago:</span>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                payment.status === 'Completed' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                payment.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}>
                {payment.status === 'Completed' ? 'Completado' :
                 payment.status === 'Pending' ? 'Pendiente' : 'Fallido'}
              </span>
            </div>

            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-400">Monto pagado:</span>
              <span className="text-2xl font-bold text-purple-400">
                ${payment.amount?.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-400">Fecha de pago:</span>
              <span className="text-slate-300">
                {new Date(payment.paymentDate).toLocaleDateString('es-MX', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>

            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-400">Método de pago:</span>
              <span className="text-slate-300">{payment.paymentMethod || 'PayPal'}</span>
            </div>

            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-400">Tipo de compra:</span>
              <span className="text-slate-300">
                {payment.purchaseType === 'Package' ? 'Paquete de cursos' : 'Curso individual'}
              </span>
            </div>

            {payment.gatewayReference && (
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-400">Referencia PayPal:</span>
                <span className="text-slate-300 text-sm font-mono">{payment.gatewayReference}</span>
              </div>
            )}
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-slate-300 mb-3">Detalles de la compra</h3>
            
            {payment.courseTitle && (
              <div className="bg-slate-800/50 rounded-2xl p-4 mb-3 border border-slate-700/50">
                <p className="text-xs text-slate-500 mb-1">Curso:</p>
                <p className="font-semibold text-white">{payment.courseTitle}</p>
              </div>
            )}

            {payment.packageTitle && (
              <div className="bg-slate-800/50 rounded-2xl p-4 mb-3 border border-slate-700/50">
                <p className="text-xs text-slate-500 mb-1">Paquete:</p>
                <p className="font-semibold text-white">{payment.packageTitle}</p>
              </div>
            )}

            <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
              <p className="text-xs text-slate-500 mb-1">Comprador:</p>
              <p className="font-semibold text-white">{payment.userName}</p>
            </div>
          </div>

          <div className="text-center text-xs text-slate-600 mb-6">
            <p>Este comprobante es un documento digital válido.</p>
            <p>Fecha de emisión: {new Date().toLocaleDateString('es-MX')}</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => window.print()}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-3 px-6 rounded-2xl transition"
            >
              Imprimir / Guardar PDF
            </button>
            <button
              onClick={() => navigate('/my-courses')}
              className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-3 px-6 rounded-2xl border border-slate-700 transition"
            >
              Volver a mis cursos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptPage;
