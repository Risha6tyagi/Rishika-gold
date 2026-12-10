import { products } from '../data/products';
import { BrandWordmark } from './BrandWordmark';
import './Footer.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Collection', href: '#collection' },
  { label: 'About Us', href: '#about' },
  { label: 'The Ritual', href: '#ritual' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ onSelectProduct }) {
  const handleProductClick = (product) => {
    const collectionEl = document.getElementById('collection');
    collectionEl?.scrollIntoView({ behavior: 'smooth' });
    onSelectProduct(product);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <a href="#home" aria-label="Rishika Gold — Back to top">
              <BrandWordmark tone="light" />
            </a>
            <p className="site-footer__description">
              Thoughtfully presented agarbatti fragrances inspired by Indian
              traditions, prayer spaces, and quiet everyday moments.
            </p>
          </div>

          <div className="site-footer__column">
            <h3 className="site-footer__heading">Navigation</h3>
            <ul className="site-footer__list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="site-footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__column">
            <h3 className="site-footer__heading">Our Collection</h3>
            <ul className="site-footer__list">
              {products.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    className="site-footer__link site-footer__link--button"
                    onClick={() => handleProductClick(product)}
                  >
                    {product.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__column">
            <h3 className="site-footer__heading">Enquiries</h3>
            <p className="site-footer__note">
              Looking for product information or trade enquiries?
            </p>
            <a href="#contact" className="site-footer__cta">
              Let&rsquo;s Connect
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>&copy; {new Date().getFullYear()} Rishika Gold. All rights reserved.</p>
          <p className="site-footer__bottom-meta">Premium Agarbatti · 100 g Collection</p>
        </div>
      </div>
    </footer>
  );
}
