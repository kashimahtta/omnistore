import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found">
      <h2>Page not found</h2>
      <p className="empty-message">The page you’re looking for doesn’t exist.</p>
      <Link to="/">Return to the store</Link>
    </section>
  );
}

export default NotFound;
