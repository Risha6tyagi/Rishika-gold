import havanDhuniImg from '../assets/products/havan-dhuni.jpeg';
import './Hero.css';

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="section-label">Premium Agarbatti</span>
          <h1 className="hero__title">Bring Home the Art of Fragrance.</h1>
          <p className="hero__copy">
            Thoughtfully presented fragrances for moments of prayer, peaceful pauses
            and everyday rituals.
          </p>

          <div className="hero__actions">
            <a href="#collection" className="btn btn-primary">
              Explore Our Collection
            </a>
            <a href="#world" className="btn btn-secondary">
              Discover Rishika Gold
            </a>
          </div>

          <div className="hero__meta" aria-label="Collection summary">
            <span>Five Signature Fragrances</span>
            <span className="hero__meta-divider" aria-hidden="true" />
            <span>100 g Packs</span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <img
              src={havanDhuniImg}
              alt="Rishika Gold Havan Dhuni Premium Agarbatti 100 g packaging with incense sticks in a brass holder"
              className="hero__image"
            />
          </div>
          <p className="hero__caption">
            <span>Havan Dhuni</span>
            <span className="hero__caption-dot" aria-hidden="true" />
            <span>Premium Agarbatti · 100 g</span>
          </p>
        </div>
      </div>
    </section>
  );
}
