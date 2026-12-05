import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="status-card">
      <span className="pill-tag">404 Error</span>
      <h1>Page Not Found</h1>
      <p>
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </section>
  );
}

export default NotFound;
