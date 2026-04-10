import { Link } from "react-router-dom";

const cards = [
  {
    title: "Local Users",
    description: "Fetch local JSON data from the public folder using fetch().",
    to: "/local-users",
  },
  {
    title: "Users API",
    description: "Load live user information from JSONPlaceholder.",
    to: "/users-api",
  },
  {
    title: "Fake API Posts",
    description: "Use axios to fetch remote posts with refresh and filtering.",
    to: "/fake-posts",
  },
];

function Dashboard() {
  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">Skill 11</p>
        <h1>React API Integration Dashboard</h1>
        <p className="hero-copy">
          Explore local JSON data, public APIs, and axios-based fake API posts
          through a simple news portal style interface.
        </p>
      </section>

      <section className="grid">
        {cards.map((card) => (
          <article key={card.title} className="info-card">
            <h2>{card.title}</h2>
            <p>{card.description}</p>
            <Link className="button-link" to={card.to}>
              Open {card.title}
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Dashboard;
