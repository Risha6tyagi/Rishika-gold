import { products } from '../data/products';
import { ProductCard } from './ProductCard';
import './ProductCollection.css';

export function ProductCollection({ onSelectProduct }) {
  return (
    <section id="collection" className="collection-section">
      <div className="container">
        <header className="collection-section__header">
          <span className="section-label">Our Collection</span>
          <h2 className="section-heading collection-section__heading">
            Explore Our Fragrances
          </h2>
          <p className="section-lead collection-section__lead">
            Discover the Rishika Gold collection, thoughtfully presented for
            different moods and rituals.
          </p>
        </header>

        <div className="collection-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
