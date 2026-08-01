'use client';

import React from 'react';
import { SubpageBanner } from './SubpageBanner';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Navigation,
} from 'lucide-react';

interface ContactSectionProps {
  setActiveTab: (tab: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ setActiveTab }) => {
  return (
    <div className="w-full">
      <SubpageBanner
        title="Contact Us"
        breadcrumb="Contact Us"
        bgImage="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1600&auto=format&fit=crop"
        setActiveTab={setActiveTab}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Column: Details */}
          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md border border-gray-100 space-y-6">
            <div>
              <span className="text-xs font-bold text-[#701a23] tracking-wider uppercase">
                Reach Out To Us
              </span>
              <h2 className="font-serif text-3xl font-extrabold text-[#581119] mt-1">
                Get in Touch
              </h2>
              <p className="text-xs text-gray-600 mt-1">
                We are here to help and answer any question you might have. We look forward to hearing from you.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 p-3.5 rounded-lg bg-[#faf8f6] border border-gray-100">
                <div className="p-2.5 bg-[#701a23] text-[#d4af37] rounded-lg shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xs text-gray-500 uppercase tracking-wider">
                    Address
                  </h3>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">
                    Neuranga, Ghatampur, Kanpur Nagar, Uttar Pradesh - 209206
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-lg bg-[#faf8f6] border border-gray-100">
                <div className="p-2.5 bg-[#701a23] text-[#d4af37] rounded-lg shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xs text-gray-500 uppercase tracking-wider">
                    Phone
                  </h3>
                  <a
                    href="tel:+910000000000"
                    className="text-sm font-semibold text-[#701a23] hover:underline mt-0.5 block"
                  >
                    +91 00000 00000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-lg bg-[#faf8f6] border border-gray-100">
                <div className="p-2.5 bg-[#701a23] text-[#d4af37] rounded-lg shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xs text-gray-500 uppercase tracking-wider">
                    Email
                  </h3>
                  <a
                    href="mailto:vgric.neuranga@gmail.com"
                    className="text-sm font-semibold text-[#701a23] hover:underline mt-0.5 block"
                  >
                    vgric.neuranga@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3.5 rounded-lg bg-[#faf8f6] border border-gray-100">
                <div className="p-2.5 bg-[#701a23] text-[#d4af37] rounded-lg shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-xs text-gray-500 uppercase tracking-wider">
                    School Timings
                  </h3>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">
                    Monday – Saturday: 8:00 AM – 2:30 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Follow Us Buttons */}
            <div className="pt-2 border-t border-gray-100">
              <h3 className="font-bold text-xs text-gray-700 uppercase tracking-wider mb-3">
                Follow Us
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-[#1877f2] hover:bg-[#166fe5] text-white text-xs font-semibold rounded-lg flex items-center gap-2 shadow-sm transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                  <span>Facebook</span>
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] hover:opacity-95 text-white text-xs font-semibold rounded-lg flex items-center gap-2 shadow-sm transition-opacity"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>

                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-[#ff0000] hover:bg-[#cc0000] text-white text-xs font-semibold rounded-lg flex items-center gap-2 shadow-sm transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                  <span>YouTube</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Map Visual */}
          <div className="bg-white p-4 rounded-xl shadow-md border border-gray-100 flex flex-col justify-between overflow-hidden">
            <div className="relative w-full h-[360px] sm:h-[420px] rounded-lg overflow-hidden bg-[#e5e3df]">
              {/* Map Canvas Visual Representation */}
              <iframe
                title="Vipata Gulab Rani Inter College Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14332.1234567!2d80.123456!3d26.150000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDA5JzAwLjAiTiA4MMKwMDcnMjQuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                loading="lazy"
                allowFullScreen
              />

              {/* Map Floating Card Overlay */}
              <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-lg border border-gray-200 max-w-xs text-xs space-y-1">
                <div className="flex items-center gap-1.5 text-[#701a23] font-bold">
                  <MapPin className="w-4 h-4 fill-[#701a23] text-white" />
                  <span>Vipata Gulab Rani Inter College</span>
                </div>
                <p className="text-[11px] text-gray-600">
                  Neuranga, Ghatampur, Kanpur Nagar, UP
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#701a23] hover:underline pt-1"
                >
                  <Navigation className="w-3 h-3" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
