import React from 'react';
import { Phone, MessageCircle, Calendar } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-luxury-dark border-t border-luxury-gold/20 py-6 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="mb-4">
          {/* Project Info */}
          <div className="text-center mb-4">
            <h3 className="text-2xl font-display text-white mb-2">
              7 Peaks – Oxyrich Residency
            </h3>
            <p className="text-luxury-gold-light">
              Sector Omicron, Greater Noida
            </p>
            <p className="text-luxury-gold/80 text-sm">
              Developed by Eldeco Group
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-4">
            <a
              href="tel:+919999999999"
              className="flex items-center gap-2 px-6 py-3 bg-luxury-gold text-luxury-dark font-semibold rounded-lg hover:shadow-lg transition-all"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 border-2 border-luxury-gold-light text-luxury-gold-light rounded-lg hover:bg-luxury-gold-light/10 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
            <button className="flex items-center gap-2 px-6 py-3 border-2 border-luxury-gold text-luxury-gold rounded-lg hover:bg-luxury-gold/10 transition-all">
              <Calendar className="w-5 h-5" />
              Book Visit
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-luxury-gold/20 py-3"></div>

        {/* Bottom Section */}
        <div className="text-center">
          <p className="text-luxury-gold-light/60 text-sm mb-2">
            © 2024 7 Peaks – Oxyrich Residency. All rights reserved.
          </p>
          <p className="text-luxury-gold/50 text-xs">
            Luxury Living By Eldeco Group
          </p>
        </div>
      </div>
    </footer>
  );
}
