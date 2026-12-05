import { Link } from 'react-router-dom';
import { services } from '../data/services.js';

function Home() {
  const featuredServices = services.slice(0, 3);

  return (
    <div className="page">
      <section className="hero-card">
        <span className="eyebrow">Digital Product Studio</span>
        <h1>Thoughtful web interfaces, built with clarity.</h1>
        <p className="lead">
          Welcome to Northstar Studio. Explore how we design, build, and refine
          responsive React applications with clean architecture and effortless
          navigation.
        </p>
        <div className="actions-row">
          <Link to="/services" className="btn btn-primary">
            Explore Services
          </Link>
          <Link to="/about" className="btn btn-secondary">
            About Our Approach
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <h2>Core Capabilities</h2>
            <p className="muted">
              A snapshot of our services. Select any capability to inspect full
              details.
            </p>
          </div>
          <Link to="/services" className="text-link">
            View all services &rarr;
          </Link>
        </div>

        <div className="card-grid">
          {featuredServices.map((service) => (
            <article key={service.id} className="card">
              <div className="card-meta">
                <span className="badge">{service.category}</span>
                <span className="timeline">{service.timeline}</span>
              </div>
              <h3>{service.title}</h3>
              <p className="card-copy">{service.summary}</p>
              <Link to={`/services/${service.id}`} className="card-link">
                View details &rarr;
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
