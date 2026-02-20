import { useState } from 'react';
import HeroSection from './components/HeroSection';
import FeatureGrid from './components/FeatureGrid';
import LeadCapture from './components/LeadCapture';
import Footer from './components/Footer';
import StickyButton from './components/StickyButton';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [showPaymentPlan, setShowPaymentPlan] = useState(false);

  const scrollToForm = () => {
    setShowForm(true);
    const element = document.getElementById('lead-capture');
    element?.scrollIntoView({ behavior: 'smooth' });
  };
  const openPaymentPlan = () => setShowPaymentPlan(true);
  const closePaymentPlan = () => setShowPaymentPlan(false);

  return (
    <div className="bg-white">
      <HeroSection onCTA={scrollToForm} onBestPrice={openPaymentPlan} />
      <FeatureGrid />
      <LeadCapture id="lead-capture" />
      <Footer />
      <StickyButton onBestPrice={openPaymentPlan} />
      <FloatingWhatsApp />

      {showPaymentPlan && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Most Attractive Payment Plan"
          onClick={closePaymentPlan}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-luxury-gold/30 blur-2xl" />
            <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-[#0b4a2a]/20 blur-2xl" />

            <div className="relative p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#0b4a2a] px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-white">
                    Most Attractive Payment Plan
                  </div>
                  <h3 className="mt-4 text-3xl md:text-4xl font-display text-gray-900">
                    Now Pay Only 10%
                  </h3>
                  <p className="mt-2 text-gray-600">
                    Fixed EMI for 36 months
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closePaymentPlan}
                  className="h-10 w-10 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-100"
                  aria-label="Close"
                >
                  &#10005;
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-luxury-gold/20 bg-white p-5 shadow-sm">
                  <p className="text-sm uppercase tracking-widest text-gray-500">1550 Sq.ft</p>
                  <p className="mt-2 text-2xl font-semibold text-[#0b4a2a]">Rs. 20,000/-*</p>
                </div>
                <div className="rounded-2xl border border-luxury-gold/20 bg-white p-5 shadow-sm">
                  <p className="text-sm uppercase tracking-widest text-gray-500">1850 Sq.ft</p>
                  <p className="mt-2 text-2xl font-semibold text-[#0b4a2a]">Rs. 25,000/-*</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    closePaymentPlan();
                    scrollToForm();
                  }}
                  className="btn-primary bg-luxury-gold text-luxury-dark shadow-2xl"
                >
                  Enquire Now
                </button>
                <button
                  type="button"
                  onClick={closePaymentPlan}
                  className="btn-secondary border-luxury-gold text-luxury-dark hover:bg-luxury-gold/10"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
