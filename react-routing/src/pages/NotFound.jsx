import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="page">
      <section className="card empty-state">
        <span className="eyebrow">404</span>
        <h1>Page not found.</h1>
        <p className="lead">
          The route you visited doesn&apos;t match any page in this application.
        </p>
        <div className="actions-row">
          <Link to="/" className="btn btn-primary">
            Return Home
          </Link>
          <Link to="/services" className="btn btn-secondary">
            Browse Services
          </Link>
        </div>
      </section>
    </div>
  );
}

export default NotFound;
