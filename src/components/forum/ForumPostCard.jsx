import { useState } from 'react';
import ForumReplyForm from './ForumReplyForm';
import ForumReplyList from './ForumReplyList';

export default function ForumPostCard({ post, currentUserId, isInstructor, onReply, onDelete, onMarkSolution, onPin }) {
  const [showReplyForm, setShowReplyForm] = useState(false);

  return (
    <div
      className={`bg-slate-800/50 rounded-3xl border p-6 transition-all ${
        post.isSolved
          ? 'border-green-500/30'
          : post.isPinned
            ? 'border-yellow-500/30'
            : 'border-slate-700/50'
      }`}
    >
      {/* Post header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-sm font-bold text-white">
            {post.authorName?.charAt(0)?.toUpperCase() || '?'}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-white">{post.authorName}</span>
              {post.isPinned && (
                <span className="flex items-center gap-1 text-[10px] text-yellow-400 bg-yellow-500/10 px-2 py-0.5 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                  </svg>
                  Fijado
                </span>
              )}
              {post.isSolved && (
                <span className="flex items-center gap-1 text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Resuelto
                </span>
              )}
            </div>
            <span className="text-[11px] text-slate-500">
              {new Date(post.createdAt).toLocaleDateString('es-MX', {
                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
              })}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {(currentUserId === post.userId || isInstructor) && (
            <button
              onClick={() => onDelete(post.id)}
              className="p-1.5 text-slate-500 hover:text-red-400 transition-colors rounded-lg hover:bg-red-500/10"
              title="Eliminar"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
          {isInstructor && (
            <button
              onClick={() => onPin(post.id)}
              className={`p-1.5 rounded-lg transition-colors ${
                post.isPinned ? 'text-yellow-400 bg-yellow-500/10' : 'text-slate-500 hover:text-yellow-400 hover:bg-yellow-500/10'
              }`}
              title={post.isPinned ? 'Desfijar' : 'Fijar'}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Post title */}
      <h4 className="text-base font-bold text-white mb-2">{post.title}</h4>

      {/* Post content */}
      <div className={`text-sm text-slate-300 leading-relaxed mb-4 ${
        post.format === 'Code' ? 'bg-slate-900/80 rounded-xl p-4 font-mono text-green-300 whitespace-pre-wrap' : ''
      }`}>
        {post.format === 'Code' ? post.content : renderContent(post.content)}
      </div>

      {/* Post actions */}
      <div className="flex items-center gap-4 text-xs text-slate-500 border-t border-slate-700/50 pt-3">
        <button
          onClick={() => setShowReplyForm(!showReplyForm)}
          className="flex items-center gap-1.5 hover:text-purple-400 transition-colors font-semibold"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          {post.hasReplies ? `${post.replies?.length || 0} respuestas` : 'Responder'}
        </button>
        {!post.isSolved && post.userId !== currentUserId && post.hasReplies && (
          <span className="text-slate-600">·</span>
        )}
      </div>

      {/* Reply form */}
      {showReplyForm && (
        <div className="mt-4">
          <ForumReplyForm
            onSubmit={(data) => onReply(post.id, data).then(() => setShowReplyForm(false))}
            onCancel={() => setShowReplyForm(false)}
          />
        </div>
      )}

      {/* Replies */}
      <ForumReplyList
        replies={post.replies || []}
        postId={post.id}
        currentUserId={currentUserId}
        isInstructor={isInstructor}
        onReply={onReply}
        onMarkSolution={onMarkSolution}
        onPin={onPin}
        onDelete={onDelete}
      />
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
