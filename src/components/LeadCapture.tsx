import React, { useState } from 'react';
import { Send } from 'lucide-react';

interface LeadCaptureProps {
  id?: string;
}

export default function LeadCapture({ id }: LeadCaptureProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    budgetRange: '',
    configuration: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ fullName: '', mobileNumber: '', email: '', budgetRange: '', configuration: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id={id} className="py-12 md:py-16 px-6 bg-luxury-dark">
      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-display text-white mb-3">
            Book a Private Site Visit
          </h2>
          <p className="text-xl text-luxury-gold-light">
            Get Floor Plans, Price Details & Exclusive Offers
          </p>
          <div className="w-16 h-1 bg-luxury-gold mx-auto mt-4"></div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 md:p-10 shadow-2xl">
          <div className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-luxury-dark font-semibold mb-2">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Enter your name"
                className="w-full px-5 py-3 border-2 border-luxury-gold/20 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors"
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-luxury-dark font-semibold mb-2">Mobile Number</label>
              <input
                type="tel"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                required
                placeholder="10-digit mobile number"
                className="w-full px-5 py-3 border-2 border-luxury-gold/20 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-luxury-dark font-semibold mb-2">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
                className="w-full px-5 py-3 border-2 border-luxury-gold/20 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors"
              />
            </div>

            {/* Budget Range */}
            <div>
              <label className="block text-luxury-dark font-semibold mb-2">Budget Range</label>
              <select
                name="budgetRange"
                value={formData.budgetRange}
                onChange={handleChange}
                required
                className="w-full px-5 py-3 border-2 border-luxury-gold/20 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors"
              >
                <option value="">Select your budget range</option>
                <option value="50L-1Cr">50L - 1 Crore</option>
                <option value="1Cr-1.5Cr">1 - 1.5 Crore</option>
                <option value="1.5Cr-2Cr">1.5 - 2 Crore</option>
                <option value="2Cr-3Cr">2 - 3 Crore</option>
                <option value="3Cr+">3 Crore+</option>
              </select>
            </div>

            {/* Preferred Configuration */}
            <div>
              <label className="block text-luxury-dark font-semibold mb-2">Preferred Configuration</label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="configuration"
                    value="3BHK"
                    checked={formData.configuration === '3BHK'}
                    onChange={handleChange}
                    className="mr-2 w-4 h-4 accent-luxury-gold"
                  />
                  <span className="text-luxury-dark">3 BHK</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="configuration"
                    value="4BHK"
                    checked={formData.configuration === '4BHK'}
                    onChange={handleChange}
                    className="mr-2 w-4 h-4 accent-luxury-gold"
                  />
                  <span className="text-luxury-dark">4 BHK</span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full btn-primary bg-luxury-gold text-luxury-dark font-bold text-lg py-3 flex items-center justify-center gap-2 mt-6"
            >
              <Send className="w-5 h-5" />
              Get Best Price Now
            </button>

            {/* Privacy Text */}
            <p className="text-center text-gray-600 text-sm">
              🔒 <span className="font-semibold">100% Privacy.</span> No Spam. Instant Call Back.
            </p>
          </div>

          {/* Success Message */}
          {submitted && (
            <div className="mt-6 p-4 bg-luxury-green-light border-2 border-luxury-green rounded-lg text-luxury-dark text-center font-semibold animate-fade-in">
              ✓ Thank you! We'll contact you soon.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
