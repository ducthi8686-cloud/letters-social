import PostCard from "./PostCard";

function NewsFeed({
  posts,
  onLike,
  onTogglePin,
  onEdit,
  onDelete,
  onAddComment,
  onDeleteComment,
}) {
  if (posts.length === 0) {
    return (
      <p className="empty-feed">
        Chưa có bài viết nào. Hãy đăng bài đầu tiên!
      </p>
    );
  }

  return (
    <section className="news-feed">
      <h2>Bảng tin ({posts.length} bài viết)</h2>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onLike={onLike}
          onTogglePin={onTogglePin}
          onEdit={onEdit}
          onDelete={onDelete}
          onAddComment={onAddComment}
          onDeleteComment={onDeleteComment}
        />
      ))}
    </section>
  );
}

export default NewsFeed;
