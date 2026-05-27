import Sidebar from './Sidebar';

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit']">
      <Sidebar />
      <div className="lg:ml-64">
        {children}
      </div>
    </div>
  );
}
