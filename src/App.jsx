import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandIntroduction } from './components/BrandIntroduction';
import { ProductCollection } from './components/ProductCollection';
import { RitualSection } from './components/RitualSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';

export default function App() {
  const [activeProduct, setActiveProduct] = useState(null);
  const [enquiryProduct, setEnquiryProduct] = useState('');

  const handleEnquireFromModal = (product) => {
    setEnquiryProduct(product.name);
    setActiveProduct(null);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Navbar />

      <main>
        <Hero />
        <BrandIntroduction />
        <ProductCollection onSelectProduct={setActiveProduct} />
        <RitualSection />
        <AboutSection />
        <ContactSection preselectedProduct={enquiryProduct} />
      </main>

      <Footer onSelectProduct={setActiveProduct} />

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onEnquire={handleEnquireFromModal}
      />
    </div>
  );
}
