import { ArrowRight } from 'lucide-react';
import parijatamImg from '../assets/products/parijatam-harshingar.jpeg';
import './BrandIntroduction.css';

export function BrandIntroduction() {
  return (
    <section id="world" className="brand-intro">
      <div className="container brand-intro__grid">
        <div className="brand-intro__media">
          <div className="brand-intro__frame">
            <img
              src={parijatamImg}
              alt="Rishika Gold Parijatam Harshingar Premium Agarbatti 100 g packaging"
              className="brand-intro__image"
              loading="lazy"
            />
          </div>
        </div>

        <div className="brand-intro__content">
          <span className="section-label">The World of Rishika Gold</span>
          <h2 className="section-heading brand-intro__heading">
            A Fragrance for Every Meaningful Moment.
          </h2>
          <p className="section-lead brand-intro__copy">
            From traditional havan rituals to moments of quiet reflection, discover
            fragrances that bring warmth and character to your everyday spaces.
          </p>
          <div className="brand-intro__divider" aria-hidden="true" />
          <a href="#collection" className="brand-intro__link">
            <span>View All Five Fragrances</span>
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
