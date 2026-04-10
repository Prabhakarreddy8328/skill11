import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("all");

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("https://dummyjson.com/posts");
      setPosts(response.data.posts || []);
    } catch (err) {
      setError(err.message || "Unable to fetch fake API posts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const userOptions = [...new Set(posts.map((post) => post.userId))];

  const filteredPosts =
    selectedUserId === "all"
      ? posts
      : posts.filter((post) => String(post.userId) === selectedUserId);

  return (
    <main className="page-shell">
      <section className="content-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Part C</p>
            <h1>Fake API Posts</h1>
          </div>
          <div className="action-row">
            <button className="button-link button-reset" onClick={loadPosts}>
              Refresh Data
            </button>
            <Link className="button-link secondary" to="/">
              Back to Dashboard
            </Link>
          </div>
        </div>

        <div className="toolbar">
          <label htmlFor="user-filter">Filter by User ID</label>
          <select
            id="user-filter"
            value={selectedUserId}
            onChange={(event) => setSelectedUserId(event.target.value)}
          >
            <option value="all">All Users</option>
            {userOptions.map((userId) => (
              <option key={userId} value={String(userId)}>
                User {userId}
              </option>
            ))}
          </select>
        </div>

        {loading && <p className="status">Loading posts with axios...</p>}
        {error && <p className="status error">{error}</p>}

        {!loading && !error && (
          <div className="list-grid">
            {filteredPosts.map((post) => (
              <article key={post.id} className="post-card">
                <p className="post-meta">User ID: {post.userId}</p>
                <h2>{post.title}</h2>
                <p>{post.body}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default FakePostList;
