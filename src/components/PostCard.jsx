import { useState } from "react";

const CONTENT_PREVIEW_LIMIT = 120;

function PostCard({ post, onLike }) {
  const [expanded, setExpanded] = useState(false);
  const isLongContent = post.content.length > CONTENT_PREVIEW_LIMIT;
  const displayedContent =
    isLongContent && !expanded
      ? `${post.content.slice(0, CONTENT_PREVIEW_LIMIT)}...`
      : post.content;

  return (
    <article className="post-card">
      <div className="post-meta">
        <div>
          <strong>{post.author}</strong>
          {post.topic && <span className="topic-badge">{post.topic}</span>}
        </div>
        <span>{post.time || (String(post.id).startsWith("api-") ? "Từ API" : "Vừa xong")}</span>
      </div>
      <p className="post-content">{displayedContent}</p>
      {isLongContent && (
        <button
          type="button"
          className="link-button"
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? "Thu gọn" : "Xem thêm"}
        </button>
      )}
      <div className="post-actions">
        <span>{post.likes} lượt thích</span>
        <button
          type="button"
          className={post.liked ? "liked-button" : ""}
          onClick={() => onLike(post.id)}
        >
          {post.liked ? "Đã thích" : "Thích"}
        </button>
      </div>
    </article>
  );
}

export default PostCard;
