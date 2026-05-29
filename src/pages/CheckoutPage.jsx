import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import paymentService from '../services/paymentService';
import enrollmentService from '../services/enrollmentService';
import packageService from '../services/packageService';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [item, setItem] = useState(null);
  const [itemType, setItemType] = useState(null);
  const [error, setError] = useState('');

  const courseId = searchParams.get('courseId');
  const packageId = searchParams.get('packageId');

  useEffect(() => {
    const loadItem = async () => {
      if (!user) {
        navigate('/login', { state: { from: window.location.pathname } });
        return;
      }

      if (!courseId && !packageId) {
        setError('No se especificó un curso o paquete para comprar');
        setLoading(false);
        return;
      }

      try {
        if (courseId) {
          setItemType('course');
          const data = await enrollmentService.getCoursePublicDetail(courseId);
          setItem(data);
        } else if (packageId) {
          setItemType('package');
          const data = await packageService.getById(packageId);
          setItem(data);
        }
      } catch (err) {
        setError('Error al cargar la información del curso/paquete');
      } finally {
        setLoading(false);
      }
    };

    loadItem();
  }, [courseId, packageId, user, navigate]);

  const handlePayPalCheckout = async () => {
    setProcessing(true);
    setError('');

    console.log('[CheckoutPage] Iniciando pago PayPal');
    console.log('[CheckoutPage] itemType:', itemType);
    console.log('[CheckoutPage] courseId:', courseId);
    console.log('[CheckoutPage] packageId:', packageId);
    console.log('[CheckoutPage] user:', user);
    const token = localStorage.getItem('token');
    console.log('[CheckoutPage] token existe:', !!token);

    try {
      let result;
      if (itemType === 'course') {
        console.log('[CheckoutPage] Llamando a initiateCoursePayment con courseId:', courseId);
        result = await paymentService.initiateCoursePayment(courseId);
      } else {
        console.log('[CheckoutPage] Llamando a initiatePackagePayment con packageId:', packageId);
        result = await paymentService.initiatePackagePayment(packageId);
      }

      console.log('[CheckoutPage] Respuesta exitosa:', result);

      if (result.approvalUrl || result.ApprovalUrl) {
        window.location.href = result.approvalUrl || result.ApprovalUrl;
      } else {
        setError('No se pudo obtener la URL de pago de PayPal. Verifique su configuración.');
      }
    } catch (err) {
      console.error('[CheckoutPage] Payment error:', err);
      console.error('[CheckoutPage] Error name:', err.name);
      console.error('[CheckoutPage] Error message:', err.message);
      console.error('[CheckoutPage] Error stack:', err.stack);
      console.error('[CheckoutPage] Error response status:', err.response?.status);
      console.error('[CheckoutPage] Error response headers:', err.response?.headers);
      console.error('[CheckoutPage] Error response data:', err.response?.data);
      console.error('[CheckoutPage] Error request:', err.request);
      console.error('[CheckoutPage] Error config:', err.config);
      
      const msg = err.response?.data?.message || err.response?.data || 'Error al iniciar el pago';
      setError(typeof msg === 'string' ? msg : 'Error al iniciar el pago');
    } finally {
      setProcessing(false);
    }
  };

  const handleFreeEnrollment = async () => {
    setProcessing(true);
    setError('');

    try {
      if (itemType === 'course') {
        await enrollmentService.enroll(courseId);
        alert('¡Inscripción exitosa!');
        navigate(`/course/${courseId}`);
      } else {
        await packageService.enroll(packageId);
        alert('¡Inscripción exitosa en todos los cursos del paquete!');
        navigate(`/package/${packageId}`);
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data || 'Error al inscribirse';
      setError(typeof msg === 'string' ? msg : 'Error al inscribirse');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  const isFree = item?.price === 0;

  return (
    <div className="py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-5xl p-8 shadow-2xl">
          <h1 className="text-3xl font-bold text-white mb-6">
            Confirmar Inscripción
          </h1>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-2xl mb-6 text-sm">
              {error}
            </div>
          )}

          {item && (
            <>
              <div className="mb-6">
                <img
                  src={item.imageUrl || 'https://via.placeholder.com/400x200?text=Sin+imagen'}
                  alt={item.title}
                  className="w-full h-48 object-cover rounded-3xl mb-4 border border-slate-700"
                />
                <h2 className="text-2xl font-semibold text-white mb-2">
                  {item.title}
                </h2>
                <p className="text-slate-400 mb-4">{item.description}</p>
                
                {itemType === 'package' && item.courses && (
                  <div className="mt-4">
                    <h3 className="font-semibold text-slate-300 mb-2">
                      Cursos incluidos ({item.courses.length}):
                    </h3>
                    <ul className="space-y-2">
                      {item.courses.map((course, idx) => (
                        <li key={idx} className="text-slate-400 flex items-center text-sm">
                          <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                          {course.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-800 pt-6">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-lg text-slate-400">Total a pagar:</span>
                  <span className="text-3xl font-bold text-purple-400">
                    {isFree ? 'GRATIS' : `$${item.price?.toFixed(2) || '0.00'}`}
                  </span>
                </div>

                {isFree ? (
                  <button
                    onClick={handleFreeEnrollment}
                    disabled={processing}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-4 px-6 rounded-2xl transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processing ? 'Procesando...' : 'Comenzar Gratis'}
                  </button>
                ) : (
                  <button
                    onClick={handlePayPalCheckout}
                    disabled={processing}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-4 px-6 rounded-2xl transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.554 9.488c.121.545.106 1.118-.046 1.654-.473 1.665-1.593 2.799-3.244 3.728-.988.552-2.106.89-3.334 1.008v.392c0 .648-.473 1.176-1.075 1.176H9.428c-.602 0-1.075-.528-1.075-1.176v-3.19c0-.648.473-1.176 1.075-1.176h1.524c.602 0 1.075.528 1.075 1.176v.392c.928-.09 1.795-.328 2.556-.704 1.12-.56 1.84-1.392 2.108-2.44.12-.472.09-.976-.09-1.424-.27-.68-.84-1.12-1.62-1.288-.69-.152-1.44-.12-2.19.088V7.64c0-.648.473-1.176 1.075-1.176h2.43c.602 0 1.075.528 1.075 1.176v1.848h.168zm-8.854 0c.12.545.105 1.118-.047 1.654-.472 1.665-1.592 2.799-3.243 3.728-.988.552-2.106.89-3.334 1.008v.392c0 .648-.473 1.176-1.075 1.176H.568c-.602 0-1.075-.528-1.075-1.176v-3.19c0-.648.473-1.176 1.075-1.176h1.524c.602 0 1.075.528 1.075 1.176v.392c.928-.09 1.795-.328 2.556-.704 1.12-.56 1.84-1.392 2.108-2.44.12-.472.09-.976-.09-1.424-.27-.68-.84-1.12-1.62-1.288-.69-.152-1.44-.12-2.19.088V7.64c0-.648.473-1.176 1.075-1.176h2.43c.602 0 1.075.528 1.075 1.176v1.848h.168z"/>
                    </svg>
                    {processing ? 'Redirigiendo a PayPal...' : 'Pagar con PayPal'}
                  </button>
                )}

                <button
                  onClick={() => navigate(-1)}
                  className="w-full mt-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-3 px-6 rounded-2xl border border-slate-700 transition"
                >
                  Cancelar
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
