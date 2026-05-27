import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Inicio' },
    { to: '/catalog', label: 'Catálogo' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-slate-900/80 backdrop-blur-md py-4 shadow-xl">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
              <span className="text-white font-bold text-xl">T</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">Tecno<span className="text-purple-400">Academy</span></span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-colors ${isActive(link.to) ? 'text-purple-400' : 'text-slate-300 hover:text-white'}`}
              >
                {link.label}
              </Link>
            ))}
            {(user?.role === 'Admin' || user?.role === 0) && (
              <Link to="/admin/users" className={`transition-colors ${isActive('/admin/users') ? 'text-purple-400' : 'text-slate-300 hover:text-white'}`}>Usuarios</Link>
            )}
            {user && user.role !== 'Student' && user.role !== 2 && (
              <>
                <Link to="/instructor/dashboard" className={`transition-colors ${isActive('/instructor/dashboard') ? 'text-purple-400' : 'text-slate-300 hover:text-white'}`}>Dashboard</Link>
                <Link to="/instructor/courses" className={`transition-colors ${isActive('/instructor/courses') ? 'text-purple-400' : 'text-slate-300 hover:text-white'}`}>Cursos</Link>
                <Link to="/instructor/packages" className={`transition-colors ${isActive('/instructor/packages') ? 'text-purple-400' : 'text-slate-300 hover:text-white'}`}>Paquetes</Link>
              </>
            )}
            {user && (user.role === 'Student' || user.role === 2) && (
              <>
                <Link to="/my-courses" className={`transition-colors ${isActive('/my-courses') ? 'text-purple-400' : 'text-slate-300 hover:text-white'}`}>Mis Cursos</Link>
                <Link to="/certificates" className={`transition-colors ${isActive('/certificates') ? 'text-purple-400' : 'text-slate-300 hover:text-white'}`}>Certificados</Link>
              </>
            )}
            {user ? (
              <div className="flex items-center space-x-4 pl-4 border-l border-slate-700">
                <div className="text-right">
                  <p className="text-white font-bold leading-none text-sm">{user.fullName || user.name}</p>
                  <p className="text-purple-400 text-[10px] uppercase tracking-widest mt-1">{user.role}</p>
                </div>
                <button onClick={logout} className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-2 rounded-xl transition-all active:scale-95 border border-slate-700 text-sm">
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

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-slate-900 border-r border-slate-800 shadow-2xl p-6">
            <div className="flex items-center justify-between mb-8">
              <Link to="/" className="flex items-center space-x-2" onClick={() => setMobileOpen(false)}>
                <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">T</span>
                </div>
                <span className="text-lg font-bold text-white">TecnoAcademy</span>
              </Link>
              <button onClick={() => setMobileOpen(false)} className="p-1 text-slate-400 hover:text-white transition-colors">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="space-y-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive(link.to) ? 'bg-purple-500/10 text-purple-400' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
                >
                  {link.label}
                </Link>
              ))}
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
              <div className="absolute bottom-6 left-6 right-6">
                <div className="border-t border-slate-800 pt-4 mb-3">
                  <p className="text-white font-semibold text-sm">{user.fullName || user.name}</p>
                  <p className="text-purple-400 text-[10px] uppercase tracking-widest">{user.role}</p>
                </div>
                <button onClick={logout} className="w-full bg-slate-800 hover:bg-slate-700 text-white px-5 py-3 rounded-xl transition-all border border-slate-700 text-sm font-medium">
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="block w-full text-center bg-slate-800 hover:bg-slate-700 text-white px-5 py-3 rounded-xl transition-all border border-slate-700 text-sm font-medium">
                  Iniciar Sesión
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="block w-full text-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-5 py-3 rounded-xl text-sm font-medium">
                  Registrarse
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
