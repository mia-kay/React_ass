import { Link } from 'react-router-dom';

function About() {
  return (
    <section className="about-page">
      <div className="page-intro">
        <span className="pill-tag">About TechPulse</span>
        <h1>A straightforward showcase for essential hardware.</h1>
        <p className="page-subtitle">
          TechPulse is a curated technology products website created to make
          exploring modern desk and audio gear clear, fast, and distraction-free.
        </p>
      </div>

      <div className="about-card">
        <h2>What This Website Offers</h2>
        <p>
          Instead of cluttered menus and popups, TechPulse organizes a focused
          selection of everyday hardware into an easy-to-browse catalog. Each
          product includes photography, transparent pricing, and a dedicated
          details page with full product information.
        </p>
        <p>
          Built with React and React Router, every route loads smoothly inside
          a consistent layout across desktop and mobile screens.
        </p>
        <div className="about-actions">
          <Link to="/products" className="btn btn-primary">
            Explore the Catalog
          </Link>
        </div>
      </div>
    </section>
  );
}

export default About;
