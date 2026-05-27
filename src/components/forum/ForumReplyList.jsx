import { useState } from 'react';
import ForumReplyForm from './ForumReplyForm';

export default function ForumReplyList({ replies, postId, currentUserId, isInstructor, onReply, onMarkSolution, onPin, onDelete }) {
  const [replyToPost, setReplyToPost] = useState(false);

  if (!replies || replies.length === 0) {
    return (
      <div className="mt-4">
        <div className="text-center py-4">
          <p className="text-slate-500 text-xs mb-2">Sin respuestas aún</p>
          <button
            onClick={() => setReplyToPost(!replyToPost)}
            className="text-xs text-purple-400 hover:text-purple-300 font-semibold transition-colors"
          >
            Responder
          </button>
        </div>
        {replyToPost && (
          <div className="ml-6 mt-2">
            <ForumReplyForm
              onSubmit={(data) => onReply(postId, data)}
              onCancel={() => setReplyToPost(false)}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-1">
      <button
        onClick={() => setReplyToPost(!replyToPost)}
        className="text-xs text-purple-400 hover:text-purple-300 font-semibold mb-3 transition-colors"
      >
        {replyToPost ? 'Cancelar' : 'Responder'}
      </button>
      {replyToPost && (
        <div className="ml-6 mb-4">
          <ForumReplyForm
            onSubmit={(data) => onReply(postId, data)}
            onCancel={() => setReplyToPost(false)}
          />
        </div>
      )}
      <div className="space-y-2">
        {replies.map((reply) => (
          <div
            key={reply.id}
            className={`ml-6 pl-4 border-l-2 ${
              reply.isSolution
                ? 'border-green-500/50 bg-green-500/5'
                : 'border-slate-700/50'
            } rounded-r-2xl py-3 pr-4`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-[10px] font-bold text-white">
                  {reply.authorName?.charAt(0)?.toUpperCase() || '?'}
                </div>
                <span className="text-xs font-semibold text-slate-300">{reply.authorName}</span>
                <span className="text-[10px] text-slate-500">
                  {new Date(reply.createdAt).toLocaleDateString('es-MX', {
                    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                  })}
                </span>
                {reply.isSolution && (
                  <span className="flex items-center gap-1 text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Solución
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {currentUserId && currentUserId === reply.userId && (
                  <button
                    onClick={() => onDelete(reply.id)}
                    className="p-1 text-slate-500 hover:text-red-400 transition-colors"
                    title="Eliminar"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
                {isInstructor && (
                  <button
                    onClick={() => onPin(reply.id)}
                    className={`p-1 transition-colors ${reply.isPinned ? 'text-yellow-400' : 'text-slate-500 hover:text-yellow-400'}`}
                    title={reply.isPinned ? 'Desfijar' : 'Fijar'}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
            <div className={`text-xs text-slate-400 leading-relaxed mt-1 ${
              reply.format === 'Code' ? 'bg-slate-900/80 rounded-xl p-3 font-mono text-green-300 whitespace-pre-wrap' : ''
            }`}>
              {reply.format === 'Code' ? reply.content : renderContent(reply.content)}
            </div>
            {!reply.isSolution && !reply.isSolved && reply.userId !== currentUserId && (
              <button
                onClick={() => onMarkSolution(reply.id)}
                className="text-[10px] text-green-500/70 hover:text-green-400 mt-2 transition-colors font-semibold"
                title="Marcar como solución"
              >
                Marcar como solución
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function renderContent(text) {
  if (!text) return null;
  const urlRegex = /(https?:\/\/[^\s<]+[^\s<.,;:!?])/g;
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const parts = line.split(urlRegex);
    return (
      <span key={lineIdx}>
        {lineIdx > 0 && <br />}
        {parts.map((part, i) => {
          if (part.match(urlRegex)) {
            return (
              <a
                key={`${lineIdx}-${i}`}
                href={part}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-300 underline underline-offset-2 transition-colors"
              >
                {part}
              </a>
            );
          }
          return <span key={`${lineIdx}-${i}`}>{part}</span>;
        })}
      </span>
    );
  });
}
