'use client';

import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openEnquiryModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  openEnquiryModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'academics', label: 'Academics' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'student-life', label: 'Student Life' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'presence', label: 'Our Presence' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="w-full sticky top-0 z-50 shadow-md">
      {/* Top Header Contact Bar */}
      <div className="bg-[#581119] text-white text-xs py-2 px-4 sm:px-8 flex flex-wrap justify-between items-center border-b border-[#701a23]">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity">
            <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Neuranga, Ghatampur, Kanpur Nagar, UP - 209206</span>
          </div>
          <div className="flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity">
            <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
            <a href="tel:+910000000000" className="hover:underline">+91 00000 00000</a>
          </div>
          <div className="hidden md:flex items-center gap-1.5 opacity-90 hover:opacity-100 transition-opacity">
            <Mail className="w-3.5 h-3.5 text-[#d4af37]" />
            <a href="mailto:vgric.neuranga@gmail.com" className="hover:underline">vgric.neuranga@gmail.com</a>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-1 sm:mt-0">
          <span className="hidden sm:inline text-[11px] text-[#e3c78a] font-medium tracking-wide uppercase">
            Follow Us:
          </span>
          <div className="flex items-center gap-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:text-[#581119] transition-all"
              title="Facebook"
            >
              <Facebook className="w-3 h-3" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:text-[#581119] transition-all"
              title="Instagram"
            >
              <Instagram className="w-3 h-3" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:text-[#581119] transition-all"
              title="YouTube"
            >
              <Youtube className="w-3 h-3" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:text-[#581119] transition-all"
              title="Twitter"
            >
              <Twitter className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Header / Navigation */}
      <div className="bg-white px-4 sm:px-8 py-3 flex items-center justify-between border-b border-gray-100">
        {/* Brand Logo & Name */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="w-12 h-12 rounded-full bg-[#701a23] p-1 shadow-inner flex items-center justify-center text-white shrink-0 group-hover:bg-[#581119] transition-colors">
            <div className="w-full h-full rounded-full border border-[#d4af37]/60 flex items-center justify-center bg-[#701a23]">
              <GraduationCap className="w-6 h-6 text-[#d4af37]" />
            </div>
          </div>
          <div>
            <h1 className="font-serif text-lg sm:text-xl font-bold text-[#581119] leading-tight tracking-tight uppercase">
              VIPATA GULAB RANI
            </h1>
            <h2 className="text-xs sm:text-sm font-semibold text-[#701a23] tracking-widest uppercase">
              INTER COLLEGE
            </h2>
            <p className="text-[10px] text-gray-500 font-medium tracking-wider">
              NEURANGA, GHATAMPUR, KANPUR NAGAR
            </p>
          </div>
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 text-xs xl:text-sm font-medium transition-all relative ${
                  isActive
                    ? 'text-[#701a23] font-semibold'
                    : 'text-gray-600 hover:text-[#701a23]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#701a23] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Enquiry Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={openEnquiryModal}
            className="hidden sm:inline-flex items-center justify-center bg-[#701a23] text-white hover:bg-[#581119] text-xs font-semibold px-4 py-2.5 rounded-full shadow-sm hover:shadow transition-all duration-200 border border-[#d4af37]/30"
          >
            Enquiry Now
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-[#701a23] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 shadow-lg px-4 py-3 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-3 py-2.5 text-sm rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#701a23]/10 text-[#701a23] font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openEnquiryModal();
              }}
              className="mt-2 w-full bg-[#701a23] text-white py-2.5 rounded-md text-sm font-semibold hover:bg-[#581119] transition-colors"
            >
              Enquiry Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
