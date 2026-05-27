import { useState } from 'react';

export default function ForumPostForm({ onSubmit, onCancel }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [format, setFormat] = useState('Plain');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setLoading(true);
    try {
      await onSubmit({ title, content, format });
      setTitle('');
      setContent('');
      if (onCancel) onCancel();
    } catch (err) {
      console.error('Error al crear publicación:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-5xl p-8 max-w-lg w-full mx-4 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Nueva publicación</h3>
          <button
            onClick={onCancel}
            className="p-2 bg-slate-800 text-slate-400 hover:text-white rounded-xl border border-slate-700 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título de la publicación"
            className="w-full bg-slate-800/80 border border-slate-700 rounded-2xl p-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500/50 transition-all text-sm font-semibold"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Escribe tu contenido aquí..."
            rows={6}
            className={`w-full bg-slate-800/80 border border-slate-700 rounded-2xl p-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500/50 transition-all resize-none text-sm ${
              format === 'Code' ? 'font-mono' : ''
            }`}
          />
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setFormat(format === 'Code' ? 'Plain' : 'Code')}
              className={`text-xs px-3 py-1.5 rounded-xl border transition-all ${
                format === 'Code'
                  ? 'bg-purple-500/20 text-purple-400 border-purple-500/30'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-600'
              }`}
            >
              {format === 'Code' ? '</> Código' : 'Texto'}
            </button>
            <span className="text-xs text-slate-500">
              {format === 'Code'
                ? 'El contenido se mostrará como código'
                : 'Formato de texto plano'}
            </span>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={!title.trim() || !content.trim() || loading}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-3 px-8 rounded-2xl transition-all disabled:opacity-50 flex-1"
            >
              {loading ? 'Publicando...' : 'Publicar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
