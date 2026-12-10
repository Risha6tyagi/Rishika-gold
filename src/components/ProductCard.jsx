import { ArrowRight } from 'lucide-react';
import './ProductCard.css';

export function ProductCard({ product, onSelect }) {
  return (
    <button
      type="button"
      className="product-card"
      onClick={() => onSelect(product)}
      aria-label={`Explore ${product.name}, ${product.category}, ${product.packSize}`}
    >
      <div className="product-card__media">
        <img
          src={product.image}
          alt={product.imageAlt}
          className="product-card__image"
          loading="lazy"
        />
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{product.category}</span>
          <span className="product-card__pack">{product.packSize}</span>
        </div>

        <h3 className="product-card__title">{product.name}</h3>

        {product.tagline && (
          <p className="product-card__tagline">&ldquo;{product.tagline}&rdquo;</p>
        )}

        <p className="product-card__description">{product.description}</p>

        <span className="product-card__action">
          <span>Explore Product</span>
          <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>
    </button>
  );
}
