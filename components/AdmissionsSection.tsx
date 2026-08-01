'use client';

import React, { useState } from 'react';
import { SubpageBanner } from './SubpageBanner';
import { CheckCircle2, FileText, UserCheck, CheckSquare, Send, Sparkles } from 'lucide-react';
import Image from 'next/image';

interface AdmissionsSectionProps {
  setActiveTab: (tab: string) => void;
}

export const AdmissionsSection: React.FC<AdmissionsSectionProps> = ({ setActiveTab }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    studentName: '',
    parentName: '',
    studentClass: '',
    mobileNumber: '',
    classApplyingFor: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({
        studentName: '',
        parentName: '',
        studentClass: '',
        mobileNumber: '',
        classApplyingFor: '',
      });
    }, 3000);
  };

  return (
    <div className="w-full">
      <SubpageBanner
        title="Admissions"
        breadcrumb="Admissions"
        bgImage="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1600&auto=format&fit=crop"
        setActiveTab={setActiveTab}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#581119]">
            Admissions Open
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            We welcome students from Class 1 to 12th. Provide your child the best education
            and a bright future.
          </p>
        </div>

        {/* Process & Why Choose Us Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
          {/* Admission Process */}
          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md border border-gray-100">
            <h3 className="font-serif text-xl font-bold text-[#581119] mb-6 border-b border-gray-100 pb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#701a23]" />
              <span>Admission Process</span>
            </h3>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#701a23] text-[#d4af37] font-bold text-sm flex items-center justify-center shrink-0 shadow">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Enquiry Submission</h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Fill the online enquiry form or visit the campus office.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#701a23] text-[#d4af37] font-bold text-sm flex items-center justify-center shrink-0 shadow">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Interaction</h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Student interaction and parent orientation meeting with faculty.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#701a23] text-[#d4af37] font-bold text-sm flex items-center justify-center shrink-0 shadow">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Documentation</h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Submit required documents (Birth certificate, Transfer Certificate, Marksheet).
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#701a23] text-[#d4af37] font-bold text-sm flex items-center justify-center shrink-0 shadow">
                  4
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Confirmation</h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Admission confirmation and fee submission to reserve seat.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md border border-gray-100 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#581119] mb-6 border-b border-gray-100 pb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#701a23]" />
                <span>Why Choose Us?</span>
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#d4af37] shrink-0" />
                  <span className="text-sm font-semibold text-gray-800">
                    Quality Education with proven academic track record
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#d4af37] shrink-0" />
                  <span className="text-sm font-semibold text-gray-800">
                    Experienced & Caring Faculty members
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#d4af37] shrink-0" />
                  <span className="text-sm font-semibold text-gray-800">
                    Modern Infrastructure, Labs & Smart Classrooms
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#d4af37] shrink-0" />
                  <span className="text-sm font-semibold text-gray-800">
                    Focus on Overall Personality Development & Values
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#d4af37] shrink-0" />
                  <span className="text-sm font-semibold text-gray-800">
                    Safe & Supportive Campus Environment
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-gray-100 bg-[#faf6f0] p-4 rounded-lg text-xs text-gray-700">
              <span className="font-bold text-[#701a23]">Admissions Helpline:</span> Call +91 00000 00000 or visit campus during office hours (8:00 AM - 2:30 PM).
            </div>
          </div>
        </div>

        {/* Enquiry Form Card Section */}
        <div className="bg-[#581119] text-white rounded-2xl shadow-xl overflow-hidden border border-[#d4af37]/30 grid grid-cols-1 lg:grid-cols-3">
          {/* Form */}
          <div className="lg:col-span-2 p-6 sm:p-8 space-y-4">
            <div>
              <h3 className="font-serif text-2xl font-bold text-white">Enquiry Form</h3>
              <p className="text-xs text-[#e3c78a]">
                Fill out the details below to receive program details & fee structure.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-[#701a23] rounded-xl text-center space-y-2 border border-[#d4af37]">
                <CheckSquare className="w-10 h-10 text-[#d4af37] mx-auto" />
                <h4 className="font-bold text-lg">Form Submitted Successfully!</h4>
                <p className="text-xs text-gray-200">
                  Our admissions counselor will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-gray-200">
                      Student Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.studentName}
                      onChange={(e) => setFormState({ ...formState, studentName: e.target.value })}
                      placeholder="Enter student name"
                      className="w-full px-3 py-2 text-xs bg-[#701a23] border border-[#83202b] rounded text-white focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-gray-200">
                      Parent Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.parentName}
                      onChange={(e) => setFormState({ ...formState, parentName: e.target.value })}
                      placeholder="Enter parent name"
                      className="w-full px-3 py-2 text-xs bg-[#701a23] border border-[#83202b] rounded text-white focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-gray-200">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formState.mobileNumber}
                      onChange={(e) => setFormState({ ...formState, mobileNumber: e.target.value })}
                      placeholder="10-digit phone number"
                      className="w-full px-3 py-2 text-xs bg-[#701a23] border border-[#83202b] rounded text-white focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1 text-gray-200">
                      Class Applying For *
                    </label>
                    <select
                      required
                      value={formState.classApplyingFor}
                      onChange={(e) => setFormState({ ...formState, classApplyingFor: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-[#701a23] border border-[#83202b] rounded text-white focus:outline-none focus:border-[#d4af37]"
                    >
                      <option value="" className="bg-[#581119]">Select Class</option>
                      <option value="Class 1st-5th" className="bg-[#581119]">Primary (1st - 5th)</option>
                      <option value="Class 6th-8th" className="bg-[#581119]">Middle (6th - 8th)</option>
                      <option value="Class 9th-10th" className="bg-[#581119]">High School (9th - 10th)</option>
                      <option value="Class 11th-12th" className="bg-[#581119]">Intermediate (11th - 12th)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-[#d4af37] hover:bg-[#c59b27] text-[#581119] font-bold text-xs px-6 py-2.5 rounded shadow inline-flex items-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Enquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Student Photo */}
          <div className="relative h-64 lg:h-auto hidden sm:block">
            <Image
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop"
              alt="Students in uniform"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#581119] via-transparent to-transparent lg:block hidden" />
          </div>
        </div>
      </section>
    </div>
  );
};
