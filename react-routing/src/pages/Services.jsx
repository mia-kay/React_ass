import { Link } from 'react-router-dom';
import { services } from '../data/services.js';

function Services() {
  return (
    <div className="page">
      <section className="page-header">
        <span className="eyebrow">Services</span>
        <h1>Capabilities tailored to your product stage.</h1>
        <p className="lead">
          Choose a service below to view its scope, typical timeline, and key
          deliverables.
        </p>
      </section>

      <section className="card-grid">
        {services.map((service) => (
          <article key={service.id} className="card">
            <div className="card-meta">
              <span className="badge">{service.category}</span>
              <span className="timeline">{service.timeline}</span>
            </div>
            <h2>{service.title}</h2>
            <p className="card-copy">{service.summary}</p>
            <Link to={`/services/${service.id}`} className="card-link">
              Inspect service &rarr;
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Services;
