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
    <section id={id} className="pt-6 pb-8 md:pt-8 md:pb-10 px-6 bg-white">
      <div className="max-w-2xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-4">
          <h2 className="text-3xl md:text-4xl font-display text-gray-900 mb-2">
            Book Your Site Visit
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            Get Floor Plans, Price Details & Exclusive Offers
          </p>
          <div className="w-16 h-1 bg-luxury-gold mx-auto mt-3"></div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-4 md:p-6 shadow-xl border border-luxury-gold/15">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {/* Full Name */}
            <div>
              <label className="block text-luxury-dark font-semibold mb-1.5 text-sm">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Enter your name"
                className="w-full px-4 py-2.5 border border-luxury-gold/25 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors"
              />
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-luxury-dark font-semibold mb-1.5 text-sm">Mobile Number</label>
              <input
                type="tel"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                required
                placeholder="10-digit mobile number"
                className="w-full px-4 py-2.5 border border-luxury-gold/25 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-luxury-dark font-semibold mb-1.5 text-sm">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
                className="w-full px-4 py-2.5 border border-luxury-gold/25 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors"
              />
            </div>

            {/* Budget Range */}
            <div>
              <label className="block text-luxury-dark font-semibold mb-1.5 text-sm">Budget Range</label>
              <select
                name="budgetRange"
                value={formData.budgetRange}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 border border-luxury-gold/25 rounded-lg focus:border-luxury-gold focus:outline-none transition-colors"
              >
                <option value="">Select your budget range</option>
                <option value="2Cr-3Cr">2 - 3 Cr*</option>
                <option value="3Cr+">3 Cr* Above</option>
              </select>
            </div>

            {/* Preferred Configuration */}
            <div className="md:col-span-2">
              <label className="block text-luxury-dark font-semibold mb-1.5 text-sm">Preferred Configuration</label>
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
                  <span className="text-luxury-dark text-sm">3 BHK</span>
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
                  <span className="text-luxury-dark text-sm">4 BHK</span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full btn-primary bg-luxury-gold text-luxury-dark font-bold text-base py-2.5 flex items-center justify-center gap-2 mt-1"
              >
                <Send className="w-5 h-5" />
                Get Best Price Now
              </button>

              {/* Privacy Text */}
              <p className="text-center text-gray-600 text-xs mt-2">
                Privacy assured. No spam. Instant call back.
              </p>
            </div>
          </div>

          {/* Success Message */}
          {submitted && (
            <div className="mt-4 p-3 bg-luxury-green-light border border-luxury-green rounded-lg text-luxury-dark text-center font-semibold animate-fade-in">
              Thank you. We will contact you soon.
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
