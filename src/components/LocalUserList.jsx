import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function LocalUserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/users.json");
        if (!response.ok) {
          throw new Error("Failed to load local users.");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message || "Something went wrong while loading users.");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  return (
    <main className="page-shell">
      <section className="content-panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Part A</p>
            <h1>Local Users</h1>
          </div>
          <Link className="button-link secondary" to="/">
            Back to Dashboard
          </Link>
        </div>

        {loading && <p className="status">Loading local user data...</p>}
        {error && <p className="status error">{error}</p>}

        {!loading && !error && (
          <div className="list-grid">
            {users.map((user) => (
              <article key={user.id} className="user-card">
                <h2>{user.name}</h2>
                <p>
                  <strong>Email:</strong> {user.email}
                </p>
                <p>
                  <strong>Phone:</strong> {user.phone}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default LocalUserList;
