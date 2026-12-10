import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import './ProductModal.css';

export function ProductModal({ product, onClose, onEnquire }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!product) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="product-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="product-modal__close"
          aria-label="Close product details"
          onClick={onClose}
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        <div className="product-modal__grid">
          <div className="product-modal__media">
            <img
              src={product.image}
              alt={product.imageAlt}
              className="product-modal__image"
            />
          </div>

          <div className="product-modal__content">
            <span className="section-label">
              {product.brand} · {product.category}
            </span>

            <h2 id="product-modal-title" className="product-modal__title">
              {product.name}
            </h2>

            {product.tagline && (
              <p className="product-modal__tagline">&ldquo;{product.tagline}&rdquo;</p>
            )}

            <p className="product-modal__description">{product.description}</p>

            <dl className="product-modal__specs">
              <div className="product-modal__spec-row">
                <dt>Pack Size</dt>
                <dd>{product.packSize}</dd>
              </div>
              <div className="product-modal__spec-row">
                <dt>Category</dt>
                <dd>{product.category}</dd>
              </div>
              <div className="product-modal__spec-row">
                <dt>Ritual Setting</dt>
                <dd>{product.ritualContext}</dd>
              </div>
              <div className="product-modal__spec-row">
                <dt>Packaging</dt>
                <dd>{product.packagingIdentity}</dd>
              </div>
            </dl>

            <div className="product-modal__actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onEnquire(product)}
              >
                Enquire About This Fragrance
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Back to Collection
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
