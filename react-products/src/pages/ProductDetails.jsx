import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products.js';

function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <section className="status-card">
        <span className="pill-tag">Product Not Found</span>
        <h1>We could not find that product.</h1>
        <p>
          No product matched the ID <code>{id}</code>. It may have been moved or
          typed incorrectly.
        </p>
        <Link to="/products" className="btn btn-primary">
          &larr; Back to Products
        </Link>
      </section>
    );
  }

  return (
    <section className="details-page">
      <Link to="/products" className="back-link">
        &larr; Back to Products
      </Link>

      <article className="details-card">
        <div className="details-image-wrap">
          <img
            src={product.image}
            alt={product.name}
            className="details-image"
          />
        </div>

        <div className="details-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="details-price">${product.price}</p>
          <p className="details-description">{product.fullDescription}</p>

          <div className="details-actions">
            <Link to="/products" className="btn btn-outline">
              &larr; Back to Products
            </Link>
          </div>
        </div>
      </article>
    </section>
  );
}

export default ProductDetails;
