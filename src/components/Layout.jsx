import Navbar from './Navbar';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit']">
      <Navbar />
      <div>
        {children}
      </div>
    </div>
  );
}
