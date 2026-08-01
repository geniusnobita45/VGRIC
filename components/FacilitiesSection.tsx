'use client';

import React from 'react';
import { SubpageBanner } from './SubpageBanner';
import {
  Monitor,
  FlaskConical,
  Laptop,
  BookOpen,
  Trophy,
  Bus,
} from 'lucide-react';
import Image from 'next/image';

interface FacilitiesSectionProps {
  setActiveTab: (tab: string) => void;
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({ setActiveTab }) => {
  const facilities = [
    {
      id: 'smart-classrooms',
      title: 'Smart Classrooms',
      icon: Monitor,
      image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1200&auto=format&fit=crop',
      description: 'Digitally enabled classrooms with smart boards for visual learning.',
    },
    {
      id: 'science-labs',
      title: 'Science Laboratories',
      icon: FlaskConical,
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1200&auto=format&fit=crop',
      description: 'Fully equipped Physics, Chemistry & Biology practical labs.',
    },
    {
      id: 'computer-lab',
      title: 'Computer Lab',
      icon: Laptop,
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop',
      description: 'High-speed internet enabled computer lab with latest software.',
    },
    {
      id: 'library',
      title: 'Library',
      icon: BookOpen,
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop',
      description: 'Vast collection of academic books, journals, and reference material.',
    },
    {
      id: 'sports',
      title: 'Sports & Playground',
      icon: Trophy,
      image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=1200&auto=format&fit=crop',
      description: 'Spacious sports ground for cricket, football, athletics & indoor games.',
    },
    {
      id: 'transport',
      title: 'Transport Facility',
      icon: Bus,
      image: 'https://images.unsplash.com/photo-1557223562-6c77ef16210f?q=80&w=1200&auto=format&fit=crop',
      description: 'Safe and punctual school bus transportation covering major routes.',
    },
  ];

  return (
    <div className="w-full">
      <SubpageBanner
        title="Facilities"
        breadcrumb="Facilities"
        bgImage="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1600&auto=format&fit=crop"
        setActiveTab={setActiveTab}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#581119]">
            Modern Facilities for Better Learning
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            We provide world-class facilities and a safe environment to help students learn,
            grow and excel.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 group flex flex-col"
              >
                {/* Image area with maroon badge */}
                <div className="relative h-52 sm:h-60 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Bottom-left Maroon Icon Badge */}
                  <div className="absolute bottom-3 left-3 bg-[#701a23] text-white p-2.5 rounded-lg shadow-lg border border-[#d4af37]/40 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#d4af37]" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#581119] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
