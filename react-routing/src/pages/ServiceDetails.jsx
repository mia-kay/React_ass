import { Link, useParams } from 'react-router-dom';
import { services } from '../data/services.js';

function ServiceDetails() {
  const { id } = useParams();
  const service = services.find((item) => item.id === id);

  if (!service) {
    return (
      <div className="page">
        <section className="card empty-state">
          <span className="eyebrow">Service Not Found</span>
          <h1>We couldn&apos;t find that service.</h1>
          <p className="lead">
            No predefined service matched the identifier <code>{id}</code>.
          </p>
          <div className="actions-row">
            <Link to="/services" className="btn btn-primary">
              &larr; Back to Services
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="breadcrumb-row">
        <Link to="/services" className="back-link">
          &larr; Back to Services
        </Link>
      </div>

      <article className="detail-card">
        <div className="card-meta">
          <span className="badge">{service.category}</span>
          <span className="timeline">Typical timeline: {service.timeline}</span>
        </div>

        <h1>{service.title}</h1>
        <p className="lead">{service.description}</p>

        <div className="detail-section">
          <h2>Key Deliverables</h2>
          <ul className="deliverables-list">
            {service.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="actions-row">
          <Link to="/contact" className="btn btn-primary">
            Inquire About This Service
          </Link>
          <Link to="/services" className="btn btn-secondary">
            All Services
          </Link>
        </div>
      </article>
    </div>
  );
}

export default ServiceDetails;
