import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import paymentService from '../services/paymentService';

const PaymentSuccessPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [processing, setProcessing] = useState(true);
  const [status, setStatus] = useState('processing');
  const [message, setMessage] = useState('');
  const [paymentData, setPaymentData] = useState(null);

  const paymentId = searchParams.get('paymentId');
  const packageId = searchParams.get('packageId');

  useEffect(() => {
    const capturePayment = async () => {
      if (!paymentId) {
        setStatus('error');
        setMessage('Falta información del pago');
        setProcessing(false);
        return;
      }

      try {
        const payment = await paymentService.getPaymentById(parseInt(paymentId));
        const orderId = payment.gatewayReference;
        
        if (!orderId) {
          setStatus('error');
          setMessage('No hay una orden de PayPal asociada');
          setProcessing(false);
          return;
        }

        const result = await paymentService.capturePayment(parseInt(paymentId), orderId);
        
        if (result.success) {
          setStatus('success');
          setMessage('¡Pago completado exitosamente!');
          setPaymentData(result);
        } else {
          setStatus('error');
          setMessage(result.message || 'Error al procesar el pago');
        }
      } catch (err) {
        setStatus('error');
        const msg = err.response?.data?.message || 'Error al procesar el pago';
        setMessage(typeof msg === 'string' ? msg : 'Error al procesar el pago');
      } finally {
        setProcessing(false);
      }
    };

    capturePayment();
  }, [paymentId]);

  const handleContinue = () => {
    if (packageId) {
      navigate(`/package/${packageId}?payment_success=true`);
    } else {
      navigate('/my-courses?payment_success=true');
    }
  };

  return (
    <div className="flex items-center justify-center py-24 px-4">
      <div className="max-w-md w-full">
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-5xl p-8 text-center shadow-2xl">
          {status === 'processing' && (
            <>
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500 mx-auto mb-4"></div>
              <h2 className="text-2xl font-bold text-white mb-2">Procesando pago...</h2>
              <p className="text-slate-400">Por favor espera un momento</p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/30">
                <svg className="w-10 h-10 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">¡Pago Exitoso!</h2>
              <p className="text-slate-400 mb-4">{message}</p>
              <p className="text-sm text-slate-500 mb-4">Se ha enviado un comprobante a tu correo electrónico.</p>
              
              {paymentData && (
                <div className="bg-slate-800/50 rounded-2xl p-4 mb-6 text-left border border-slate-700/50">
                  <p className="text-sm text-slate-400">
                    <span className="font-semibold text-slate-300">Monto:</span> ${paymentData.amount?.toFixed(2)}
                  </p>
                  {paymentData.transactionId && (
                    <p className="text-sm text-slate-400">
                      <span className="font-semibold text-slate-300">Transacción:</span> {paymentData.transactionId}
                    </p>
                  )}
                </div>
              )}

              <button
                onClick={handleContinue}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-3 px-6 rounded-2xl transition"
              >
                Ir a mis cursos
              </button>
            </>
          )}

          {status === 'error' && (
            <>
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/30">
                <svg className="w-10 h-10 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Error en el Pago</h2>
              <p className="text-slate-400 mb-6">{message}</p>

              <div className="space-y-3">
                <button
                  onClick={() => navigate(-1)}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-3 px-6 rounded-2xl transition"
                >
                  Intentar de nuevo
                </button>
                <button
                  onClick={() => navigate('/catalog')}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-3 px-6 rounded-2xl border border-slate-700 transition"
                >
                  Volver al catálogo
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;
