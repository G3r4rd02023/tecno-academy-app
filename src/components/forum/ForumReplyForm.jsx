import { useState } from 'react';

export default function ForumReplyForm({ onSubmit, onCancel }) {
  const [content, setContent] = useState('');
  const [format, setFormat] = useState('Plain');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);
    try {
      await onSubmit({ content, format });
      setContent('');
      if (onCancel) onCancel();
    } catch (err) {
      console.error('Error al responder:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Escribe tu respuesta..."
        rows={3}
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
        <div className="flex items-center gap-2">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="text-xs text-slate-400 hover:text-slate-300 px-4 py-1.5 border border-slate-700 rounded-xl transition-all"
            >
              Cancelar
            </button>
          )}
          <button
            type="submit"
            disabled={!content.trim() || loading}
            className="text-xs bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold px-4 py-1.5 rounded-xl transition-all disabled:opacity-50"
          >
            {loading ? 'Enviando...' : 'Responder'}
          </button>
        </div>
      </div>
    </form>
  );
}
