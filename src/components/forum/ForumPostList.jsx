import ForumPostCard from './ForumPostCard';

export default function ForumPostList({ posts, currentUserId, isInstructor, onReply, onDelete, onMarkSolution, onPin }) {
  if (!posts || posts.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4">💬</div>
        <h3 className="text-xl font-bold text-white mb-2">Sin publicaciones aún</h3>
        <p className="text-slate-400 text-sm">Sé el primero en iniciar una discusión en este foro.</p>
      </div>
    );
  }

  const pinnedPosts = posts.filter(p => p.isPinned);
  const regularPosts = posts.filter(p => !p.isPinned);

  return (
    <div className="space-y-4">
      {pinnedPosts.length > 0 && (
        <div>
          {pinnedPosts.map(post => (
            <div key={post.id} className="mb-4">
              <ForumPostCard
                post={post}
                currentUserId={currentUserId}
                isInstructor={isInstructor}
                onReply={onReply}
                onDelete={onDelete}
                onMarkSolution={onMarkSolution}
                onPin={onPin}
              />
            </div>
          ))}
          {regularPosts.length > 0 && (
            <div className="border-t border-slate-700/50 pt-4" />
          )}
        </div>
      )}
      {regularPosts.map(post => (
        <div key={post.id}>
          <ForumPostCard
            post={post}
            currentUserId={currentUserId}
            isInstructor={isInstructor}
            onReply={onReply}
            onDelete={onDelete}
            onMarkSolution={onMarkSolution}
            onPin={onPin}
          />
        </div>
      ))}
    </div>
  );
}
