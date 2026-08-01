'use client';

import React from 'react';
import { SubpageBanner } from './SubpageBanner';
import { Facebook, Instagram, Search, MapPin, ExternalLink, Globe } from 'lucide-react';

interface PresenceSectionProps {
  setActiveTab: (tab: string) => void;
}

export const PresenceSection: React.FC<PresenceSectionProps> = ({ setActiveTab }) => {
  return (
    <div className="w-full">
      <SubpageBanner
        title="Our Presence"
        breadcrumb="Our Presence"
        bgImage="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1600&auto=format&fit=crop"
        setActiveTab={setActiveTab}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-12">
        {/* Research & Online Presence */}
        <div className="space-y-6">
          <div className="border-b border-gray-200 pb-3">
            <h2 className="font-serif text-2xl font-bold text-[#581119]">
              Research & Online Presence
            </h2>
            <p className="text-xs text-gray-600">
              We are active on various platforms to connect with students, parents and well-wishers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Facebook Card */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col justify-between space-y-4 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#1877f2]/10 text-[#1877f2] rounded-xl shrink-0">
                  <Facebook className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-gray-800">Facebook Page</h3>
                  <p className="text-xs font-semibold text-[#701a23]">1.0K+ Likes</p>
                </div>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Follow our official page for regular school updates, notices, announcements and events.
              </p>
              <div>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#701a23] hover:bg-[#581119] text-white text-xs font-semibold px-4 py-2 rounded inline-flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <span>Visit Facebook</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Instagram Card */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex flex-col justify-between space-y-4 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-pink-100 text-[#e1306c] rounded-xl shrink-0">
                  <Instagram className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-gray-800">Instagram Profile</h3>
                  <p className="text-xs font-semibold text-[#701a23]">100+ Followers</p>
                </div>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Glimpses of campus activities, student achievements, sports events and student life.
              </p>
              <div>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#701a23] hover:bg-[#581119] text-white text-xs font-semibold px-4 py-2 rounded inline-flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <span>Visit Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Public Listings & Map Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Public Listings */}
          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-3">
              <h2 className="font-serif text-2xl font-bold text-[#581119]">
                Public Listings
              </h2>
              <p className="text-xs text-gray-600">
                You can also find us on trusted platforms.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Justdial */}
              <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100 space-y-3 flex flex-col justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 font-extrabold text-sm flex items-center justify-center">
                    JD
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-800">Justdial</h3>
                    <p className="text-[11px] text-gray-500">Verified Listing</p>
                  </div>
                </div>
                <div>
                  <a
                    href="https://justdial.com"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#701a23] hover:bg-[#581119] text-white text-xs font-semibold px-4 py-2 rounded inline-flex items-center gap-1.5 transition-colors w-full justify-center shadow-sm"
                  >
                    <span>View Listing</span>
                  </a>
                </div>
              </div>

              {/* Google */}
              <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100 space-y-3 flex flex-col justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 font-extrabold text-sm flex items-center justify-center">
                    G
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-gray-800">Google</h3>
                    <p className="text-[11px] text-gray-500">Search & Reviews</p>
                  </div>
                </div>
                <div>
                  <a
                    href="https://google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#701a23] hover:bg-[#581119] text-white text-xs font-semibold px-4 py-2 rounded inline-flex items-center gap-1.5 transition-colors w-full justify-center shadow-sm"
                  >
                    <span>Search Us</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map Location */}
          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-3">
              <h2 className="font-serif text-2xl font-bold text-[#581119]">
                Map Location
              </h2>
              <p className="text-xs text-gray-600">
                Direct navigation on Google Maps.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#701a23]/10 text-[#701a23] rounded-full shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-gray-800">
                    Vipata Gulab Rani Inter College
                  </h3>
                  <p className="text-xs text-gray-600">
                    Neuranga, Ghatampur, Kanpur Nagar, UP
                  </p>
                </div>
              </div>

              <div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#701a23] hover:bg-[#581119] text-white text-xs font-semibold px-5 py-2.5 rounded inline-flex items-center gap-2 transition-colors shadow-sm"
                >
                  <Globe className="w-4 h-4 text-[#d4af37]" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
