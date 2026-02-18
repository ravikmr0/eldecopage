import { useState } from 'react';
import HeroSection from './components/HeroSection';
import FeatureGrid from './components/FeatureGrid';
import LeadCapture from './components/LeadCapture';
import Footer from './components/Footer';
import StickyButton from './components/StickyButton';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  const [showForm, setShowForm] = useState(false);

  const scrollToForm = () => {
    setShowForm(true);
    const element = document.getElementById('lead-capture');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-luxury-cream">
      <HeroSection onCTA={scrollToForm} />
      <FeatureGrid />
      <LeadCapture id="lead-capture" />
      <Footer />
      <StickyButton onClick={scrollToForm} />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
