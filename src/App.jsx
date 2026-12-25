import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import NewsFeed from "./components/NewsFeed";
import CreatePostForm from "./components/CreatePostForm";
import { initialPosts } from "./data/posts";
import { getPosts, sendPost } from "./services/postService";

function mergeUniquePosts(current, incoming) {
  const existingIds = new Set(current.map((post) => post.id));
  const uniqueIncoming = incoming.filter((post) => !existingIds.has(post.id));
  return [...current, ...uniqueIncoming];
}

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        setLoading(true);
        setError("");
        const apiPosts = await getPosts(controller.signal);
        setPosts((current) => mergeUniquePosts(current, apiPosts));
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadPosts();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    document.title = `Letters Social Mini - ${posts.length} bài viết`;
  }, [posts.length]);

  async function handleReloadApi() {
    try {
      setReloading(true);
      setError("");
      const apiPosts = await getPosts();
      setPosts((current) => mergeUniquePosts(current, apiPosts));
    } catch (err) {
      setError(err.message);
    } finally {
      setReloading(false);
    }
  }

  function handleLike(id) {
    setPosts((current) =>
      current.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1),
            }
          : post
      )
    );
  }

  async function handleAddPost(newPost) {
    try {
      setSending(true);
      setSendError("");
      await sendPost(newPost);

      const now = new Date();
      const formattedTime = now.toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
      });

      const localPost = {
        id: `local-${Date.now()}`,
        ...newPost,
        time: formattedTime,
        likes: 0,
        liked: false,
        comments: [],
      };

      setPosts((current) => [localPost, ...current]);
      setShowForm(false);
      setShowFeed(true);
      setSelectedTopic("Tất cả");
      setLikedOnly(false);
      return true;
    } catch (err) {
      setSendError(err.message);
      return false;
    } finally {
      setSending(false);
    }
  }

  const filteredPosts = posts.filter(
    (post) =>
      (selectedTopic === "Tất cả" || post.topic === selectedTopic) &&
      (!likedOnly || post.liked)
  );

  const apiPostCount = posts.filter((post) =>
    String(post.id).startsWith("api-")
  ).length;
  const localPostCount = posts.length - apiPostCount;

  return (
    <>
      <Header />
      <main className="page">
        <div className="toolbar">
          <button type="button" onClick={() => setShowForm((v) => !v)}>
            {showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
          </button>
          <button type="button" onClick={() => setShowFeed((v) => !v)}>
            {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </button>
          <button
            type="button"
            onClick={handleReloadApi}
            disabled={loading || reloading}
          >
            {reloading ? "Đang tải lại..." : "Tải lại từ API"}
          </button>
        </div>

        {showForm && (
          <div>
            {sending && (
              <p className="status-message" role="status">
                Đang gửi bài viết...
              </p>
            )}
            {sendError && (
              <p className="error-message" role="alert">
                {sendError}
              </p>
            )}
            <CreatePostForm onAddPost={handleAddPost} />
          </div>
        )}

        <div className="filters">
          <div className="filter-group">
            <label htmlFor="topic-filter">Chủ đề: </label>
            <select
              id="topic-filter"
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
            >
              <option>Tất cả</option>
              <option>Học tập</option>
              <option>Công nghệ</option>
              <option>Chia sẻ</option>
            </select>
          </div>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={likedOnly}
              onChange={(e) => setLikedOnly(e.target.checked)}
            />
            Chỉ xem bài đã thích
          </label>
        </div>

        {posts.length > 0 && (
          <div className="stats-bar">
            {localPostCount > 0 && <span>Bài cục bộ: {localPostCount}</span>}
            {apiPostCount > 0 && <span>Bài từ API: {apiPostCount}</span>}
          </div>
        )}

        {loading && (
          <p className="status-message" role="status">
            Đang tải bài viết từ API...
          </p>
        )}
        {error && (
          <p className="error-message" role="alert">
            {error}. Đang dùng dữ liệu mẫu.
          </p>
        )}

        {showFeed && <NewsFeed posts={filteredPosts} onLike={handleLike} />}
      </main>
      <Footer />
    </>
  );
}

export default App;
