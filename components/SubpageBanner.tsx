'use client';

import React from 'react';

interface SubpageBannerProps {
  title: string;
  breadcrumb: string;
  bgImage?: string;
  setActiveTab: (tab: string) => void;
}

export const SubpageBanner: React.FC<SubpageBannerProps> = ({
  title,
  breadcrumb,
  bgImage = 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1600&auto=format&fit=crop',
  setActiveTab,
}) => {
  return (
    <div className="relative w-full h-48 sm:h-60 bg-[#581119] text-white flex items-center justify-center overflow-hidden">
      {/* Background Image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay scale-105"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#581119] via-[#581119]/80 to-black/40" />

      {/* Decorative Gold Border line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

      {/* Title & Breadcrumbs */}
      <div className="relative z-10 text-center px-4 space-y-2">
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wide drop-shadow-md">
          {title}
        </h1>
        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-gray-300">
          <button
            onClick={() => setActiveTab('home')}
            className="hover:text-[#d4af37] text-[#e3c78a] transition-colors"
          >
            Home
          </button>
          <span className="text-[#d4af37]">&gt;</span>
          <span className="text-white font-semibold">{breadcrumb}</span>
        </div>
      </div>
    </div>
  );
};
