import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="home-page">
      <div className="hero-banner">
        <span className="pill-tag">Curated Tech Hardware</span>
        <h1>Everyday tech gear designed for modern workspaces.</h1>
        <p className="hero-description">
          Welcome to TechPulse, a clean technology catalog showcasing reliable
          audio, desk accessories, storage, and power essentials. Browse our
          collection and inspect detailed specifications for every product.
        </p>
        <div className="hero-actions">
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
          <Link to="/about" className="btn btn-outline">
            Learn More
          </Link>
        </div>
      </div>

      <div className="highlights-grid">
        <div className="highlight-card">
          <h2>Thoughtfully Selected</h2>
          <p>
            Every item in our catalog focuses on everyday durability, clean
            industrial design, and dependable performance.
          </p>
        </div>
        <div className="highlight-card">
          <h2>Clear Specifications</h2>
          <p>
            Open any product page to review pricing, category details, and a
            complete overview before deciding what fits your setup.
          </p>
        </div>
        <div className="highlight-card">
          <h2>Simple Browsing</h2>
          <p>
            Move effortlessly between the catalog and individual product views
            with fast client-side navigation.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Home;
