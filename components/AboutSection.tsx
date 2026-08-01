'use client';

import React from 'react';
import { SubpageBanner } from './SubpageBanner';
import { Users, GraduationCap, Award, BookOpen, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

interface AboutSectionProps {
  setActiveTab: (tab: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ setActiveTab }) => {
  return (
    <div className="w-full">
      <SubpageBanner
        title="About Us"
        breadcrumb="About Us"
        bgImage="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1600&auto=format&fit=crop"
        setActiveTab={setActiveTab}
      />

      {/* Our Legacy Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left Description */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-[#701a23] tracking-wider uppercase">
                Our Story
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#581119] mt-1">
                Our Legacy
              </h2>
            </div>

            <p className="text-sm text-gray-700 leading-relaxed italic border-l-2 border-[#d4af37] pl-3">
              Vipata Gulab Rani Inter College has a rich legacy of imparting education
              since its establishment. Our mission is to empower knowledge, discipline
              and values to become responsible citizens.
            </p>

            {/* List of Key Points */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <div className="p-2 bg-[#701a23]/10 text-[#701a23] rounded-full shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-gray-800">
                  Dedicated & Experienced Faculty
                </span>
              </div>

              <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <div className="p-2 bg-[#701a23]/10 text-[#701a23] rounded-full shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-gray-800">
                  Focus on Academic Excellence
                </span>
              </div>

              <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <div className="p-2 bg-[#701a23]/10 text-[#701a23] rounded-full shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-gray-800">
                  Safe & Nurturing Environment
                </span>
              </div>

              <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                <div className="p-2 bg-[#701a23]/10 text-[#701a23] rounded-full shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-gray-800">
                  Overall Personality Development
                </span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-80 sm:h-[400px] rounded-xl overflow-hidden shadow-xl border-4 border-white">
            <Image
              src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1200&auto=format&fit=crop"
              alt="School Campus Building"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Principal's Message Section */}
      <section className="bg-gradient-to-b from-white to-[#faf6f0] py-12 border-y border-gray-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-lg border border-[#d4af37]/30 flex flex-col md:flex-row items-center gap-8">
            {/* Principal Circle Portrait */}
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-[#701a23] shadow-md shrink-0">
              <Image
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop"
                alt="Principal"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Message Content */}
            <div className="space-y-3 text-center md:text-left">
              <h3 className="font-serif text-2xl font-bold text-[#581119]">
                Principal&apos;s Message
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed italic">
                &ldquo;Education is the most powerful weapon which you can use to change the world. At Vipata Gulab Rani Inter College, we believe in nurturing the potential of every student and guiding them towards a successful future.&rdquo;
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">
                Let&apos;s learn, grow and achieve together.
              </p>
              <div className="pt-2">
                <p className="text-sm font-bold text-[#701a23]">— Principal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Banner */}
      <section className="bg-[#581119] text-white py-10 my-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2 text-[#d4af37]">
                <Users className="w-6 h-6" />
                <span className="font-serif text-3xl sm:text-4xl font-extrabold text-white">
                  1200+
                </span>
              </div>
              <p className="text-xs uppercase tracking-wider text-gray-300 font-semibold">
                Students
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2 text-[#d4af37]">
                <GraduationCap className="w-6 h-6" />
                <span className="font-serif text-3xl sm:text-4xl font-extrabold text-white">
                  45+
                </span>
              </div>
              <p className="text-xs uppercase tracking-wider text-gray-300 font-semibold">
                Teachers
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2 text-[#d4af37]">
                <BookOpen className="w-6 h-6" />
                <span className="font-serif text-3xl sm:text-4xl font-extrabold text-white">
                  20+
                </span>
              </div>
              <p className="text-xs uppercase tracking-wider text-gray-300 font-semibold">
                Classes
              </p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-center gap-2 text-[#d4af37]">
                <Award className="w-6 h-6" />
                <span className="font-serif text-3xl sm:text-4xl font-extrabold text-white">
                  10+
                </span>
              </div>
              <p className="text-xs uppercase tracking-wider text-gray-300 font-semibold">
                Years of Excellence
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
