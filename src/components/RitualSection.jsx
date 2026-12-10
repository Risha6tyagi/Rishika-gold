import { Flame, Moon, Sun } from 'lucide-react';
import './RitualSection.css';

const RITUAL_PILLARS = [
  {
    number: '01',
    title: 'Everyday Moments',
    description:
      'Fragrance for the spaces and moments that make a house feel like home.',
    Icon: Sun,
  },
  {
    number: '02',
    title: 'Sacred Rituals',
    description:
      'A collection inspired by traditional prayer and havan rituals.',
    Icon: Flame,
  },
  {
    number: '03',
    title: 'Moments of Calm',
    description:
      'Fragrances for quiet pauses and peaceful surroundings.',
    Icon: Moon,
  },
];

export function RitualSection() {
  return (
    <section id="ritual" className="ritual-section">
      <div className="container">
        <header className="ritual-section__header">
          <span className="section-label">The Rishika Gold Experience</span>
          <h2 className="section-heading ritual-section__heading">
            More Than a Fragrance. A Part of Your Ritual.
          </h2>
        </header>

        <div className="ritual-grid">
          {RITUAL_PILLARS.map(({ number, title, description, Icon }) => (
            <article key={number} className="ritual-card">
              <div className="ritual-card__top">
                <span className="ritual-card__icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.25} />
                </span>
                <span className="ritual-card__number">{number}</span>
              </div>
              <h3 className="ritual-card__title">{title}</h3>
              <p className="ritual-card__copy">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
