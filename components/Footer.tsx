'use client';

import React from 'react';

interface FooterProps {
  setActiveTab?: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="w-full bg-[#581119] text-white border-t border-[#701a23]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-300 gap-3">
        <p className="text-center sm:text-left">
          © {new Date().getFullYear()} Vipata Gulab Rani Inter College. All Rights Reserved.
        </p>
        <div className="flex items-center gap-4 text-gray-300">
          <button
            onClick={() => setActiveTab && setActiveTab('privacy')}
            className="hover:text-[#d4af37] transition-colors"
          >
            Privacy Policy
          </button>
          <span>|</span>
          <button
            onClick={() => setActiveTab && setActiveTab('terms')}
            className="hover:text-[#d4af37] transition-colors"
          >
            Terms & Conditions
          </button>
        </div>
      </div>
    </footer>
  );
};
