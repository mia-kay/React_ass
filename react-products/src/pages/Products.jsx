import { Link } from 'react-router-dom';
import { products } from '../data/products.js';

function Products() {
  return (
    <section className="products-page">
      <div className="page-intro">
        <span className="pill-tag">Product Catalog</span>
        <h1>Tech Products</h1>
        <p className="page-subtitle">
          Explore our collection of {products.length} curated tech essentials.
          Select any item to view its full details.
        </p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <article key={product.id} className="product-card">
            <div className="product-image-wrap">
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
            </div>

            <div className="product-card-body">
              <div className="product-meta">
                <span className="product-category">{product.category}</span>
                <span className="product-price">${product.price}</span>
              </div>
              <h2 className="product-title">{product.name}</h2>
              <p className="product-summary">{product.shortDescription}</p>
              <Link
                to={`/products/${product.id}`}
                className="btn btn-primary product-btn"
              >
                View Details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Products;
