import { useState, useEffect } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import heroImage from './assets/hero.png'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import AppLayout from './components/AppLayout'
import Catalog from './pages/Catalog'
import CourseDetail from './pages/CourseDetail'
import PackageDetail from './pages/PackageDetail'
import CheckoutPage from './pages/CheckoutPage'
import PaymentSuccessPage from './pages/PaymentSuccessPage'
import PaymentCancelPage from './pages/PaymentCancelPage'
import MyCoursesPage from './pages/MyCoursesPage'
import ReceiptPage from './pages/ReceiptPage'
import CertificatesPage from './pages/CertificatesPage'
import CertificateDetailPage from './pages/CertificateDetailPage'
import CertificateVerifyPage from './pages/CertificateVerifyPage'
import CourseList from './pages/instructor/CourseList'
import CourseCreate from './pages/instructor/CourseCreate'
import CourseEdit from './pages/instructor/CourseEdit'
import PackageList from './pages/instructor/PackageList'
import PackageCreate from './pages/instructor/PackageCreate'
import PackageEdit from './pages/instructor/PackageEdit'
import InstructorDashboard from './pages/instructor/InstructorDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminUsers from './pages/admin/AdminUsers'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'

const HomePage = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [packages, setPackages] = useState([])
  const [courses, setCourses] = useState([])

  useEffect(() => {
    import('./services/packageService').then(mod => {
      mod.default.getAll().then(res => {
        const data = res.success ? res.data : res
        if (Array.isArray(data)) setPackages(data.slice(0, 3))
      }).catch(() => {})
    })
    import('./services/courseService').then(mod => {
      mod.default.getAll().then(res => {
        const data = res.success ? res.data : res
        if (Array.isArray(data)) setCourses(data.filter(c => c.isPublished).slice(0, 3))
      }).catch(() => {})
    })
  }, [])

  // Cambiar el estado del navbar al hacer scroll
  const handleScroll = () => {
    setIsScrolled(window.pageYOffset > 50)
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen font-['Outfit'] selection:bg-purple-500/30 bg-slate-950">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-linear-to-tr from-purple-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">Tecno<span className="text-purple-400">Academy</span></span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <Link to="/" className="text-slate-300 hover:text-white transition-colors">Inicio</Link>
            <Link to="/catalog" className="text-slate-300 hover:text-white transition-colors">Catálogo</Link>
            {(user?.role === 'Admin' || user?.role === 0) && (
              <Link to="/admin/users" className="text-slate-300 hover:text-white transition-colors">Usuarios</Link>
            )}
            {user && user.role !== 'Student' && user.role !== 2 && (
              <>
                <Link to="/instructor/dashboard" className="text-slate-300 hover:text-white transition-colors">Dashboard</Link>
                <Link to="/instructor/courses" className="text-slate-300 hover:text-white transition-colors">Cursos</Link>
                <Link to="/instructor/packages" className="text-slate-300 hover:text-white transition-colors">Paquetes</Link>
              </>
            )}
            {user && (user.role === 'Student' || user.role === 2) && (
              <>
                <Link to="/my-courses" className="text-slate-300 hover:text-white transition-colors">Mis Cursos</Link>
                <Link to="/certificates" className="text-slate-300 hover:text-white transition-colors">Certificados</Link>
              </>
            )}
            <a href="#" className="text-slate-300 hover:text-white transition-colors">Comunidad</a>
            
            {user ? (
              <div className="flex items-center space-x-4 pl-4 border-l border-slate-700">
                <div className="text-right">
                  <p className="text-white font-bold leading-none">{user.fullName}</p>
                  <p className="text-purple-400 text-[10px] uppercase tracking-widest mt-1">{user.role}</p>
                </div>
                <button 
                  onClick={logout}
                  className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-2 rounded-xl transition-all active:scale-95 border border-slate-700"
                >
                  Salir
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-slate-300 hover:text-white transition-colors">Iniciar Sesión</Link>
                <Link to="/register" className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2.5 rounded-full transition-all active:scale-95 shadow-lg shadow-purple-600/20">
                  Registrarse
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 text-slate-300 hover:text-white transition-colors"
            aria-label="Menú"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-200 pointer-events-none -z-10 opacity-30">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-250 h-150 bg-purple-600/20 blur-[120px] rounded-full"></div>
          <div className="absolute top-1/4 left-1/3 w-150 h-100 bg-blue-600/10 blur-[100px] rounded-full"></div>
        </div>

        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 text-left space-y-8">
            <div className="inline-flex items-center space-x-2 bg-slate-800/50 border border-slate-700/50 px-4 py-1.5 rounded-full text-purple-400 text-xs font-semibold tracking-wider uppercase">
              <span className="flex h-2 w-2 rounded-full bg-purple-400 animate-pulse"></span>
              <span>Inscripciones abiertas 2026</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold leading-[1.1] text-white">
              Domina el <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-blue-400">Futuro Digital</span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-lg leading-relaxed">
              Formación especializada en desarrollo, IA y diseño. Aprende de expertos y construye proyectos reales que impacten al mundo.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button onClick={() => navigate('/catalog')} className="px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-slate-100 transition-all active:scale-95 flex items-center justify-center space-x-2 group">
                <span>Ver Catálogo</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="px-8 py-4 bg-slate-800/50 text-white font-bold rounded-2xl border border-slate-700 hover:bg-slate-800 transition-all active:scale-95">
                Prueba Gratis
              </button>
            </div>
          </div>
          
          <div className="md:w-1/2 mt-16 md:mt-0 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden border border-slate-700/50 shadow-2xl shadow-purple-500/10">
              <img 
                src={heroImage} 
                alt="Imagen principal de Tecno Academy" 
                className="w-full object-cover aspect-square md:aspect-4/3"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-slate-900/90 backdrop-blur-xl p-6 rounded-2xl border border-slate-700/50 shadow-2xl animate-bounce-slow">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-bold text-lg">Certificación Oficial</p>
                  <p className="text-slate-400 text-sm">Validez Internacional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-20 bg-slate-900/50">
        <div className="container mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">¿Por qué elegir Tecno Academy?</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Nuestro método se basa en el aprendizaje práctico y mentoría personalizada para que logres tus objetivos.</p>
        </div>
        
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
          {[
            { title: 'Proyectos Reales', desc: 'Construye un portafolio sólido trabajando en desafíos del mundo real desde el primer día.', icon: '🚀', color: 'purple' },
            { title: 'Mentores Expertos', desc: 'Aprende de profesionales activos en la industria que te guiarán paso a paso.', icon: '💡', color: 'blue' },
            { title: 'Comunidad Global', desc: 'Conecta con miles de estudiantes y amplia tu red de contactos profesionales.', icon: '🌐', color: 'cyan' }
          ].map((feature, idx) => (
            <div key={idx} className="bg-slate-800/40 p-8 rounded-3xl border border-slate-700/50 hover:bg-slate-800/60 transition-all hover:-translate-y-2 group">
              <div className={`text-4xl mb-6 bg-${feature.color}-500/10 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cursos Destacados */}
      {courses.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">Cursos Destacados</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Los cursos más populares para impulsar tu carrera.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {courses.map(course => (
                <Link key={course.id} to={`/course/${course.id}`} className="bg-slate-800/40 rounded-3xl border border-purple-500/30 overflow-hidden hover:border-purple-500/50 transition-all hover:-translate-y-2 group block">
                  <div className="aspect-video bg-slate-800 relative">
                    {course.imageUrl ? (
                      <img src={course.imageUrl} alt={course.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-700 text-4xl font-bold">📖</div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{course.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2">{course.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-white font-bold text-lg">
                        {course.price > 0 ? `$${course.price}` : 'Gratis'}
                      </span>
                      <span className="text-xs text-slate-500">{course.modulesCount || 0} módulos</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-10">
              <button onClick={() => navigate('/catalog')} className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-2xl border border-slate-700 transition-all">
                Ver Todos los Cursos
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Paquetes Destacados */}
      {packages.length > 0 && (
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">Paquetes Destacados</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Ahorra comprando paquetes de cursos con descuentos exclusivos.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {packages.map(pkg => (
                <Link key={pkg.id} to={`/package/${pkg.id}`} className="bg-slate-800/40 rounded-3xl border border-blue-500/30 overflow-hidden hover:border-blue-500/50 transition-all hover:-translate-y-2 group block">
                  <div className="aspect-video bg-slate-800 relative">
                    {pkg.imageUrl ? (
                      <img src={pkg.imageUrl} alt={pkg.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-700 text-4xl font-bold">📦</div>
                    )}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-400 border border-blue-500/50">
                        Paquete
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{pkg.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2">{pkg.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {pkg.totalOriginalPrice > pkg.price && (
                          <span className="text-slate-500 line-through text-sm">${pkg.totalOriginalPrice}</span>
                        )}
                        <span className="text-white font-bold">${pkg.price}</span>
                      </div>
                      {pkg.savingsAmount > 0 && (
                        <span className="text-green-400 text-xs font-bold">-${pkg.savingsAmount.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-10">
              <button onClick={() => navigate('/catalog')} className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-2xl border border-slate-700 transition-all">
                Ver Todos los Paquetes
              </button>
            </div>
          </div>
        </section>
      )}

      <footer className="py-12 border-t border-slate-800">
        <div className="container mx-auto px-6 text-center text-slate-500 text-sm">
          <p>© 2026 Tecno Academy. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-slate-900 border-r border-slate-800 shadow-2xl p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <span className="text-lg font-bold text-white">Menú</span>
              <button onClick={() => setMobileOpen(false)} className="p-1 text-slate-400 hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="space-y-1">
              <Link to="/" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white">Inicio</Link>
              <Link to="/catalog" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white">Catálogo</Link>
              <div className="border-t border-slate-800 my-4" />
              {(user?.role === 'Admin' || user?.role === 0) && (
                <Link to="/admin/users" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white">Usuarios</Link>
              )}
              {user && user.role !== 'Student' && user.role !== 2 && (
                <>
                  <Link to="/instructor/dashboard" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white">Dashboard</Link>
                  <Link to="/instructor/courses" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white">Cursos</Link>
                  <Link to="/instructor/packages" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white">Paquetes</Link>
                </>
              )}
              {user && (user.role === 'Student' || user.role === 2) && (
                <>
                  <Link to="/my-courses" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white">Mis Cursos</Link>
                  <Link to="/certificates" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white">Certificados</Link>
                </>
              )}
            </div>
            {user ? (
              <div className="border-t border-slate-800 pt-4 mt-4">
                <p className="text-white font-semibold text-sm">{user.fullName || user.name}</p>
                <p className="text-purple-400 text-[10px] uppercase tracking-widest mb-3">{user.role}</p>
                <button onClick={logout} className="w-full bg-slate-800 hover:bg-slate-700 text-white px-5 py-3 rounded-xl transition-all border border-slate-700 text-sm font-medium">
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <div className="border-t border-slate-800 pt-4 mt-4 space-y-2">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="block w-full text-center bg-slate-800 hover:bg-slate-700 text-white px-5 py-3 rounded-xl transition-all border border-slate-700 text-sm font-medium">Iniciar Sesión</Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="block w-full text-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-3 rounded-xl text-sm font-medium">Registrarse</Link>
              </div>
            )}
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}} />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/catalog" element={<Layout><Catalog /></Layout>} />
      <Route path="/course/:id" element={<Layout><CourseDetail /></Layout>} />
      <Route path="/package/:id" element={<Layout><PackageDetail /></Layout>} />
      <Route path="/checkout" element={<Layout><CheckoutPage /></Layout>} />
      <Route path="/payment/success" element={<Layout><PaymentSuccessPage /></Layout>} />
      <Route path="/payment/cancel" element={<Layout><PaymentCancelPage /></Layout>} />
      <Route path="/payment/receipt/:id" element={<Layout><ReceiptPage /></Layout>} />
      <Route path="/my-courses" element={
        <ProtectedRoute>
          <AppLayout><MyCoursesPage /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/certificates" element={
        <ProtectedRoute>
          <AppLayout><CertificatesPage /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/certificates/:id" element={
        <ProtectedRoute>
          <AppLayout><CertificateDetailPage /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/certificates/verify" element={<Layout><CertificateVerifyPage /></Layout>} />
      <Route path="/certificates/verify/:code" element={<Layout><CertificateVerifyPage /></Layout>} />
      <Route path="/login" element={<Layout><Login /></Layout>} />
      <Route path="/register" element={<Layout><Register /></Layout>} />
      <Route path="/forgot-password" element={<Layout><ForgotPassword /></Layout>} />
      <Route path="/reset-password" element={<Layout><ResetPassword /></Layout>} />
      
      {/* Rutas de Instructor */}
      <Route path="/instructor/courses" element={
        <ProtectedRoute allowedRoles={[0, 1]}>
          <AppLayout><CourseList /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/instructor/courses/create" element={
        <ProtectedRoute allowedRoles={[0, 1]}>
          <AppLayout><CourseCreate /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/instructor/courses/edit/:id" element={
        <ProtectedRoute allowedRoles={[0, 1]}>
          <AppLayout><CourseEdit /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/instructor/packages" element={
        <ProtectedRoute allowedRoles={[0, 1]}>
          <AppLayout><PackageList /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/instructor/packages/create" element={
        <ProtectedRoute allowedRoles={[0, 1]}>
          <AppLayout><PackageCreate /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/instructor/packages/edit/:id" element={
        <ProtectedRoute allowedRoles={[0, 1]}>
          <AppLayout><PackageEdit /></AppLayout>
        </ProtectedRoute>
      } />
      
      {/* Dashboard */}
      <Route path="/instructor/dashboard" element={
        <ProtectedRoute allowedRoles={[0, 1]}>
          <AppLayout><InstructorDashboard /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={[0]}>
          <AppLayout><AdminDashboard /></AppLayout>
        </ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute allowedRoles={[0]}>
          <AppLayout><AdminUsers /></AppLayout>
        </ProtectedRoute>
      } />
    </Routes>
  )
}

export default App
