import { Link } from 'react-router-dom';

const principles = [
  {
    title: 'Structure First',
    description:
      'Every page and component has a single, clear responsibility so the codebase remains approachable as it grows.',
  },
  {
    title: 'Predictable Navigation',
    description:
      'Shared layouts and semantic links keep visitors oriented across top-level sections and nested detail views.',
  },
  {
    title: 'Responsive by Default',
    description:
      'Fluid grids, readable line lengths, and balanced spacing adapt naturally from phones to desktop monitors.',
  },
];

function About() {
  return (
    <div className="page">
      <section className="page-header">
        <span className="eyebrow">About Us</span>
        <h1>Focused engineering for modern web experiences.</h1>
        <p className="lead">
          Northstar Studio is a small, craft-driven web practice focused on
          maintainable frontend architecture, crisp visual design, and fast
          user journeys.
        </p>
      </section>

      <section className="section">
        <h2>How We Work</h2>
        <div className="card-grid">
          {principles.map((item) => (
            <article key={item.title} className="card">
              <h3>{item.title}</h3>
              <p className="card-copy">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="callout">
        <div>
          <h2>Interested in working together?</h2>
          <p className="muted">
            Browse our full service catalog or reach out directly with a project
            note.
          </p>
        </div>
        <div className="actions-row">
          <Link to="/services" className="btn btn-primary">
            Browse Services
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;
