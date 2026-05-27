import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname.startsWith(path);

  const linkClass = (path, icon, label) => (
    <Link
      to={path}
      onClick={() => setMobileOpen(false)}
      className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all group ${
        isActive(path)
          ? 'bg-gradient-to-r from-purple-600/20 to-blue-600/20 text-purple-400 border border-purple-500/20'
          : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
      }`}
      title={collapsed ? label : undefined}
    >
      <span className="text-lg flex-shrink-0">{icon}</span>
      {!collapsed && <span className="truncate">{label}</span>}
    </Link>
  );

  const instructorLinks = [
    { path: '/instructor/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/instructor/courses', icon: '📚', label: 'Cursos' },
    { path: '/instructor/packages', icon: '📦', label: 'Paquetes' },
  ];

  const studentLinks = [
    { path: '/my-courses', icon: '📖', label: 'Mis Cursos' },
    { path: '/certificates', icon: '🎓', label: 'Certificados' },
  ];

  const adminLinks = [
    { path: '/admin/dashboard', icon: '⚙️', label: 'Admin' },
    { path: '/admin/users', icon: '👥', label: 'Usuarios' },
    { path: '/instructor/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/instructor/courses', icon: '📚', label: 'Cursos' },
    { path: '/instructor/packages', icon: '📦', label: 'Paquetes' },
  ];

  let links;
  if (user?.role === 'Admin' || user?.role === 0) {
    links = adminLinks;
  } else if (user?.role !== 'Student' && user?.role !== 2) {
    links = instructorLinks;
  } else {
    links = studentLinks;
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`px-4 ${collapsed ? 'text-center' : ''} pt-6 pb-8`}>
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20 flex-shrink-0">
            <span className="text-white font-bold text-xl">T</span>
          </div>
          {!collapsed && (
            <span className="text-xl font-bold tracking-tight text-white">
              Tecno<span className="text-purple-400">Academy</span>
            </span>
          )}
        </Link>
      </div>

      {/* Nav links */}
      <nav className="flex-1 space-y-1 px-3">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
            location.pathname === '/' ? 'bg-purple-500/10 text-purple-400' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
          }`}
          title={collapsed ? 'Inicio' : undefined}
        >
          <span className="text-lg flex-shrink-0">🏠</span>
          {!collapsed && <span>Inicio</span>}
        </Link>
        <Link
          to="/catalog"
          onClick={() => setMobileOpen(false)}
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
            location.pathname === '/catalog' ? 'bg-purple-500/10 text-purple-400' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
          }`}
          title={collapsed ? 'Catálogo' : undefined}
        >
          <span className="text-lg flex-shrink-0">🔍</span>
          {!collapsed && <span>Catálogo</span>}
        </Link>
        <div className="border-t border-slate-800 my-3" />
        {links.map(l => (
          <div key={l.path}>
            {linkClass(l.path, l.icon, l.label)}
          </div>
        ))}
      </nav>

      {/* Collapse toggle (desktop) */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="hidden lg:block px-4 py-2 text-slate-500 hover:text-white transition-colors text-center"
        title={collapsed ? 'Expandir' : 'Colapsar'}
      >
        <svg className={`h-5 w-5 mx-auto transition-transform ${collapsed ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
        </svg>
      </button>

      {/* User info + logout */}
      <div className={`border-t border-slate-800 p-4 ${collapsed ? 'text-center' : ''}`}>
        <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            {user?.fullName?.charAt(0)?.toUpperCase() || user?.name?.charAt(0)?.toUpperCase() || '?'}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.fullName || user?.name || 'Usuario'}</p>
              <p className="text-[10px] text-purple-400 uppercase tracking-widest">{user?.role}</p>
            </div>
          )}
        </div>
        <button
          onClick={logout}
          className={`mt-3 flex items-center gap-2 text-xs text-slate-400 hover:text-red-400 transition-colors w-full ${collapsed ? 'justify-center' : ''}`}
          title="Cerrar sesión"
        >
          <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          {!collapsed && <span>Cerrar sesión</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar with hamburger */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-slate-900/90 backdrop-blur-md px-4 py-3 flex items-center justify-between shadow-xl">
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 text-slate-300 hover:text-white transition-colors"
          aria-label="Abrir menú"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">T</span>
          </div>
          <span className="text-lg font-bold text-white">TecnoAcademy</span>
        </Link>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Desktop sidebar */}
      <aside className={`hidden lg:flex flex-col fixed left-0 top-0 bottom-0 z-30 bg-slate-900/90 border-r border-slate-800 transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
        {sidebarContent}
      </aside>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-slate-900 border-r border-slate-800 shadow-2xl overflow-y-auto">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
