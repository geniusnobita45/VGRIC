'use client';

import React from 'react';
import { GraduationCap, Users, Building2, Sparkles, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { ScrollFrameHero } from '@/components/scroll-animation/ScrollFrameHero';

interface HomeSectionProps {
  setActiveTab: (tab: string) => void;
  openEnquiryModal: () => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  setActiveTab,
}) => {
  return (
    <div className="w-full">
      {/* Cinematic scroll hero; existing page content remains above the canvas layer. */}
      <ScrollFrameHero onDiscover={() => setActiveTab('about')} />

      {/* Existing feature cards continue after the animation range. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-20 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1 */}
          <div className="bg-[#701a23] text-white p-5 rounded-lg shadow-xl border border-[#d4af37]/30 hover:-translate-y-1 transition-transform duration-300 flex items-start gap-4">
            <div className="p-3 bg-[#581119] rounded-lg text-[#d4af37] border border-[#d4af37]/20 shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-white mb-1">
                Quality Education
              </h3>
              <p className="text-xs text-gray-200 leading-relaxed">
                Strong academic foundation for every student.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#701a23] text-white p-5 rounded-lg shadow-xl border border-[#d4af37]/30 hover:-translate-y-1 transition-transform duration-300 flex items-start gap-4">
            <div className="p-3 bg-[#581119] rounded-lg text-[#d4af37] border border-[#d4af37]/20 shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-white mb-1">
                Experienced Faculty
              </h3>
              <p className="text-xs text-gray-200 leading-relaxed">
                Dedicated teachers guiding every step.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#701a23] text-white p-5 rounded-lg shadow-xl border border-[#d4af37]/30 hover:-translate-y-1 transition-transform duration-300 flex items-start gap-4">
            <div className="p-3 bg-[#581119] rounded-lg text-[#d4af37] border border-[#d4af37]/20 shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-white mb-1">
                Modern Facilities
              </h3>
              <p className="text-xs text-gray-200 leading-relaxed">
                Smart classrooms, labs, library & more.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-[#701a23] text-white p-5 rounded-lg shadow-xl border border-[#d4af37]/30 hover:-translate-y-1 transition-transform duration-300 flex items-start gap-4">
            <div className="p-3 bg-[#581119] rounded-lg text-[#d4af37] border border-[#d4af37]/20 shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-white mb-1">
                Holistic Development
              </h3>
              <p className="text-xs text-gray-200 leading-relaxed">
                Encouraging talents beyond classrooms.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-10 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left Text */}
          <div className="space-y-5">
            <div>
              <span className="text-xs font-bold text-[#701a23] tracking-wider uppercase">
                Welcome to
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#581119] mt-1 leading-tight">
                Vipata Gulab Rani Inter College
              </h2>
            </div>

            <p className="text-sm text-gray-700 leading-relaxed">
              Vipata Gulab Rani Inter College, Neuranga, Ghatampur, Kanpur Nagar is
              committed to providing quality education in a supportive and inspiring
              environment. We aim to nurture responsible individuals equipped with
              knowledge, skills and values to excel in life.
            </p>

            <div>
              <button
                onClick={() => setActiveTab('about')}
                className="bg-[#701a23] hover:bg-[#581119] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded shadow hover:shadow-md transition-all inline-flex items-center gap-2"
              >
                <span>Know More About Us</span>
                <ArrowRight className="w-4 h-4 text-[#d4af37]" />
              </button>
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 relative h-56 sm:h-64 rounded-xl overflow-hidden shadow-md group">
              <Image
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop"
                alt="Students in classroom"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative h-40 sm:h-48 rounded-xl overflow-hidden shadow-md group">
              <Image
                src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1200&auto=format&fit=crop"
                alt="School facade building"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="relative h-40 sm:h-48 rounded-xl overflow-hidden shadow-md group">
              <Image
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop"
                alt="Student studying at desk"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
