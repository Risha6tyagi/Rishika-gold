import divineAuraImg from '../assets/products/divine-aura.jpeg';
import './AboutSection.css';

export function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="container about-section__grid">
        <div className="about-section__content">
          <span className="section-label">About Rishika Gold</span>
          <h2 className="section-heading about-section__heading">
            Rooted in Ritual. Presented with Elegance.
          </h2>
          <p className="section-lead about-section__copy">
            Rishika Gold brings together ritual-inspired fragrances for the moments
            that hold meaning in everyday life. Discover a collection that reflects
            the familiarity of Indian traditions through a contemporary brand
            experience.
          </p>

          <div className="about-section__note">
            <span className="about-section__note-label">Thoughtful Presentation</span>
            <p className="about-section__note-text">
              Each 100 g pack is crafted to complement prayer rooms, quiet living
              spaces, and daily rituals without visual excess.
            </p>
          </div>
        </div>

        <div className="about-section__media">
          <div className="about-section__frame">
            <img
              src={divineAuraImg}
              alt="Rishika Gold Divine Aura Premium Agarbatti 100 g amber and gold packaging"
              className="about-section__image"
              loading="lazy"
            />
          </div>
          <p className="about-section__caption">
            Divine Aura — Ghar Mein Mandir Sa Ehsaas
          </p>
        </div>
      </div>
    </section>
  );
}
