'use client';

import React from 'react';
import { SubpageBanner } from './SubpageBanner';
import { Trophy, Users, Music, ShieldCheck, Quote } from 'lucide-react';
import Image from 'next/image';

interface StudentLifeSectionProps {
  setActiveTab: (tab: string) => void;
}

export const StudentLifeSection: React.FC<StudentLifeSectionProps> = ({ setActiveTab }) => {
  return (
    <div className="w-full">
      <SubpageBanner
        title="Student Life"
        breadcrumb="Student Life"
        bgImage="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=1600&auto=format&fit=crop"
        setActiveTab={setActiveTab}
      />

      {/* Beyond Academics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#581119]">
            Beyond Academics
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            We believe in holistic development. Our students actively participate in various
            co-curricular and extracurricular activities.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Sports */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:border-[#701a23] hover:shadow-xl transition-all text-center group">
            <div className="w-14 h-14 rounded-full bg-[#701a23]/10 text-[#701a23] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#701a23] group-hover:text-[#d4af37] transition-colors">
              <Trophy className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#581119] mb-2">
              Sports
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Indoor & outdoor games for physical fitness and teamwork.
            </p>
          </div>

          {/* Clubs & Societies */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:border-[#701a23] hover:shadow-xl transition-all text-center group">
            <div className="w-14 h-14 rounded-full bg-[#701a23]/10 text-[#701a23] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#701a23] group-hover:text-[#d4af37] transition-colors">
              <Users className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#581119] mb-2">
              Clubs & Societies
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Encouraging creativity, innovation and leadership teamwork.
            </p>
          </div>

          {/* Cultural Events */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:border-[#701a23] hover:shadow-xl transition-all text-center group">
            <div className="w-14 h-14 rounded-full bg-[#701a23]/10 text-[#701a23] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#701a23] group-hover:text-[#d4af37] transition-colors">
              <Music className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#581119] mb-2">
              Cultural Events
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Annual functions, celebrations, debate and art competitions.
            </p>
          </div>

          {/* NSS & Discipline */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:border-[#701a23] hover:shadow-xl transition-all text-center group">
            <div className="w-14 h-14 rounded-full bg-[#701a23]/10 text-[#701a23] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#701a23] group-hover:text-[#d4af37] transition-colors">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#581119] mb-2">
              NSS & Discipline
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Building values, social responsibility and community discipline.
            </p>
          </div>
        </div>

        {/* Gallery Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="relative h-48 rounded-xl overflow-hidden shadow group">
            <Image
              src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop"
              alt="Cultural Performance"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative h-48 rounded-xl overflow-hidden shadow group">
            <Image
              src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=800&auto=format&fit=crop"
              alt="Sports Day Athletics"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative h-48 rounded-xl overflow-hidden shadow group">
            <Image
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop"
              alt="Group Science Project"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative h-48 rounded-xl overflow-hidden shadow group">
            <Image
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop"
              alt="Students in Uniform"
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Motivational Quote Banner */}
        <div className="bg-gradient-to-r from-[#faf5ee] via-[#f7ebd8] to-[#faf5ee] border border-[#d4af37]/40 rounded-2xl p-8 text-center max-w-4xl mx-auto shadow-sm relative overflow-hidden">
          <Quote className="w-10 h-10 text-[#d4af37] mx-auto mb-2 opacity-60" />
          <p className="font-serif text-xl sm:text-2xl font-bold text-[#581119] italic leading-snug">
            &ldquo;Education is not just about books, it&apos;s about life.&rdquo;
          </p>
        </div>
      </section>
    </div>
  );
};
