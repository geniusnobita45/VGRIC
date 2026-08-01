'use client';

import React from 'react';
import { SubpageBanner } from './SubpageBanner';
import {
  BookOpen,
  GraduationCap,
  Award,
  FlaskConical,
  Calculator,
  Globe,
  Laptop,
  Languages,
  Sparkles,
  Layers,
  ArrowRight,
} from 'lucide-react';
import Image from 'next/image';

interface AcademicsSectionProps {
  setActiveTab: (tab: string) => void;
  openEnquiryModal: () => void;
}

export const AcademicsSection: React.FC<AcademicsSectionProps> = ({
  setActiveTab,
  openEnquiryModal,
}) => {
  return (
    <div className="w-full">
      <SubpageBanner
        title="Academics"
        breadcrumb="Academics"
        bgImage="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop"
        setActiveTab={setActiveTab}
      />

      {/* Academic Programs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="font-serif text-3xl font-bold text-[#581119]">
            Our Academic Programs
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            We offer a comprehensive curriculum from Class 1 to 12th, affiliated to the
            recognized board, ensuring holistic academic growth.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:border-[#701a23] hover:shadow-xl transition-all group flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-[#701a23]/10 text-[#701a23] flex items-center justify-center mb-4 group-hover:bg-[#701a23] group-hover:text-white transition-colors">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#581119] mb-2">
                Primary Classes (1st - 5th)
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Strong foundation in basic subjects with activity based learning.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100">
              <span className="text-[11px] font-semibold text-[#701a23]">Classes 1 to 5</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:border-[#701a23] hover:shadow-xl transition-all group flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-[#701a23]/10 text-[#701a23] flex items-center justify-center mb-4 group-hover:bg-[#701a23] group-hover:text-white transition-colors">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#581119] mb-2">
                Middle Classes (6th - 8th)
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Building concepts with practical knowledge and skill development.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100">
              <span className="text-[11px] font-semibold text-[#701a23]">Classes 6 to 8</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:border-[#701a23] hover:shadow-xl transition-all group flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-[#701a23]/10 text-[#701a23] flex items-center justify-center mb-4 group-hover:bg-[#701a23] group-hover:text-white transition-colors">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#581119] mb-2">
                High School (9th - 10th)
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Focused learning with subject specialization and exam prep.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100">
              <span className="text-[11px] font-semibold text-[#701a23]">Classes 9 to 10</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:border-[#701a23] hover:shadow-xl transition-all group flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-[#701a23]/10 text-[#701a23] flex items-center justify-center mb-4 group-hover:bg-[#701a23] group-hover:text-white transition-colors">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#581119] mb-2">
                Intermediate (11th - 12th)
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Streams: Science, Commerce, Arts with career guidance.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100">
              <span className="text-[11px] font-semibold text-[#701a23]">Classes 11 to 12</span>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects We Offer */}
      <section className="bg-white py-12 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#581119]">
              Subjects We Offer
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            <div className="bg-[#faf8f6] p-4 rounded-xl text-center hover:bg-[#701a23] hover:text-white transition-all group cursor-default shadow-sm border border-gray-100">
              <FlaskConical className="w-8 h-8 mx-auto text-[#701a23] group-hover:text-[#d4af37] mb-2 transition-colors" />
              <p className="text-xs font-bold">Science</p>
            </div>

            <div className="bg-[#faf8f6] p-4 rounded-xl text-center hover:bg-[#701a23] hover:text-white transition-all group cursor-default shadow-sm border border-gray-100">
              <Calculator className="w-8 h-8 mx-auto text-[#701a23] group-hover:text-[#d4af37] mb-2 transition-colors" />
              <p className="text-xs font-bold">Mathematics</p>
            </div>

            <div className="bg-[#faf8f6] p-4 rounded-xl text-center hover:bg-[#701a23] hover:text-white transition-all group cursor-default shadow-sm border border-gray-100">
              <BookOpen className="w-8 h-8 mx-auto text-[#701a23] group-hover:text-[#d4af37] mb-2 transition-colors" />
              <p className="text-xs font-bold">English</p>
            </div>

            <div className="bg-[#faf8f6] p-4 rounded-xl text-center hover:bg-[#701a23] hover:text-white transition-all group cursor-default shadow-sm border border-gray-100">
              <Languages className="w-8 h-8 mx-auto text-[#701a23] group-hover:text-[#d4af37] mb-2 transition-colors" />
              <p className="text-xs font-bold">Hindi</p>
            </div>

            <div className="bg-[#faf8f6] p-4 rounded-xl text-center hover:bg-[#701a23] hover:text-white transition-all group cursor-default shadow-sm border border-gray-100">
              <Globe className="w-8 h-8 mx-auto text-[#701a23] group-hover:text-[#d4af37] mb-2 transition-colors" />
              <p className="text-xs font-bold">Social Science</p>
            </div>

            <div className="bg-[#faf8f6] p-4 rounded-xl text-center hover:bg-[#701a23] hover:text-white transition-all group cursor-default shadow-sm border border-gray-100">
              <Laptop className="w-8 h-8 mx-auto text-[#701a23] group-hover:text-[#d4af37] mb-2 transition-colors" />
              <p className="text-xs font-bold">Computer</p>
            </div>
          </div>

          <div className="text-center mt-8">
            <button
              onClick={openEnquiryModal}
              className="bg-[#701a23] hover:bg-[#581119] text-white font-semibold text-xs px-6 py-2.5 rounded shadow inline-flex items-center gap-2"
            >
              <span>Explore More / Enquire Syllabus</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#d4af37]" />
            </button>
          </div>
        </div>
      </section>

      {/* Classroom Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative h-60 rounded-xl overflow-hidden shadow-md group">
            <Image
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop"
              alt="Classroom interactive learning"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative h-60 rounded-xl overflow-hidden shadow-md group">
            <Image
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop"
              alt="Students writing exam"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative h-60 rounded-xl overflow-hidden shadow-md group">
            <Image
              src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1200&auto=format&fit=crop"
              alt="Science experiment lab"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
