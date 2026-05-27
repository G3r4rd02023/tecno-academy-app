import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useForum } from '../../hooks/useForum';
import ForumPostList from './ForumPostList';
import ForumPostForm from './ForumPostForm';

export default function ForumTab({ courseId, isInstructor }) {
  const { user } = useAuth();
  const {
    forum,
    posts,
    loading,
    error,
    isLocked,
    createPost,
    createReply,
    deletePost,
    markAsSolution,
    pinComment,
    refetch
  } = useForum(courseId);

  const [showNewPostForm, setShowNewPostForm] = useState(false);
  const [actionError, setActionError] = useState(null);

  const handleCreatePost = async (data) => {
    try {
      await createPost(data);
      setShowNewPostForm(false);
      setActionError(null);
    } catch (err) {
      setActionError(typeof err === 'string' ? err : 'Error al crear publicación');
    }
  };

  const handleReply = async (postId, data) => {
    try {
      await createReply(postId, data);
      setActionError(null);
    } catch (err) {
      setActionError(typeof err === 'string' ? err : 'Error al responder');
    }
  };

  const handleDelete = async (postId) => {
    if (!window.confirm('¿Estás seguro de eliminar esta publicación?')) return;
    try {
      await deletePost(postId);
      setActionError(null);
    } catch (err) {
      setActionError(typeof err === 'string' ? err : 'Error al eliminar');
    }
  };

  const handleMarkSolution = async (commentId) => {
    try {
      await markAsSolution(commentId);
      setActionError(null);
    } catch (err) {
      setActionError(typeof err === 'string' ? err : 'Error al marcar como solución');
    }
  };

  const handlePin = async (commentId) => {
    try {
      await pinComment(commentId);
      setActionError(null);
    } catch (err) {
      setActionError(typeof err === 'string' ? err : 'Error al fijar publicación');
    }
  };

  if (loading) {
    return (
      <div className="bg-slate-900/50 backdrop-blur-xl rounded-5xl border border-slate-800 p-10 shadow-2xl">
        <div className="flex items-center justify-center py-16">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-slate-900/50 backdrop-blur-xl rounded-5xl border border-slate-800 p-10 shadow-2xl">
        <div className="text-center py-12">
          <div className="text-4xl mb-4">😕</div>
          <p className="text-slate-400">{error}</p>
          <button
            onClick={refetch}
            className="mt-4 text-sm text-purple-400 hover:text-purple-300 font-semibold transition-colors"
          >
            Intentar de nuevo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl rounded-5xl border border-slate-800 p-10 shadow-2xl">
      {/* Forum header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-2xl font-bold text-white">{forum?.title || 'Foro de discusión'}</h2>
            {isLocked && (
              <span className="flex items-center gap-1 text-[11px] text-red-400 bg-red-500/10 px-2.5 py-1 rounded-full font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Bloqueado
              </span>
            )}
          </div>
          <p className="text-sm text-slate-400">{forum?.description || 'Participa en la discusión'}</p>
        </div>
        {!isLocked && (
          <button
            onClick={() => setShowNewPostForm(true)}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold text-sm py-2.5 px-5 rounded-2xl transition-all flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Nueva publicación
          </button>
        )}
      </div>

      {actionError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-2xl mb-6 text-sm">
          {actionError}
        </div>
      )}

      {isLocked && (
        <div className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 px-4 py-3 rounded-2xl mb-6 text-sm flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          Este foro está bloqueado. No se pueden crear nuevas publicaciones o respuestas.
        </div>
      )}

      {/* Posts */}
      <ForumPostList
        posts={posts}
        currentUserId={user?.id}
        isInstructor={isInstructor}
        onReply={handleReply}
        onDelete={handleDelete}
        onMarkSolution={handleMarkSolution}
        onPin={handlePin}
      />

      <div className="text-xs text-slate-600 mt-6 text-center">
        {posts.length} {posts.length === 1 ? 'publicación' : 'publicaciones'}
      </div>

      {/* New post modal */}
      {showNewPostForm && (
        <ForumPostForm
          onSubmit={handleCreatePost}
          onCancel={() => setShowNewPostForm(false)}
        />
      )}
    </div>
  );
}
