'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HomeSection } from '@/components/HomeSection';
import { AboutSection } from '@/components/AboutSection';
import { AcademicsSection } from '@/components/AcademicsSection';
import { FacilitiesSection } from '@/components/FacilitiesSection';
import { StudentLifeSection } from '@/components/StudentLifeSection';
import { GallerySection } from '@/components/GallerySection';
import { AdmissionsSection } from '@/components/AdmissionsSection';
import { ContactSection } from '@/components/ContactSection';
import { PresenceSection } from '@/components/PresenceSection';
import { EnquiryModal } from '@/components/EnquiryModal';
import { Layers, LayoutGrid } from 'lucide-react';

export default function Page() {
  const [activeTab, setActiveTab] = useState('home');
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'tabbed' | 'overview'>('tabbed');

  const openEnquiryModal = () => setIsEnquiryModalOpen(true);
  const closeEnquiryModal = () => setIsEnquiryModalOpen(false);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    if (viewMode === 'overview') {
      setViewMode('tabbed');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f6] text-gray-800">
      {/* Fixed top switcher floating badge */}
      <div className="fixed bottom-4 left-4 z-40 bg-[#581119] text-white p-1.5 rounded-full shadow-2xl border border-[#d4af37]/50 flex items-center gap-1 backdrop-blur-md">
        <button
          onClick={() => setViewMode('tabbed')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-full flex items-center gap-1.5 transition-all ${
            viewMode === 'tabbed'
              ? 'bg-[#d4af37] text-[#581119] shadow'
              : 'text-gray-300 hover:text-white'
          }`}
          title="Interactive Tabbed View"
        >
          <Layers className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Navigation View</span>
        </button>

        <button
          onClick={() => setViewMode('overview')}
          className={`px-3 py-1.5 text-xs font-semibold rounded-full flex items-center gap-1.5 transition-all ${
            viewMode === 'overview'
              ? 'bg-[#d4af37] text-[#581119] shadow'
              : 'text-gray-300 hover:text-white'
          }`}
          title="Show All 9 Pages Stacked"
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Full Site Showcase</span>
        </button>
      </div>

      {/* Main Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        openEnquiryModal={openEnquiryModal}
      />

      {/* Main Content Area */}
      <main className="flex-grow w-full">
        {viewMode === 'tabbed' ? (
          <>
            {activeTab === 'home' && (
              <HomeSection
                setActiveTab={handleTabChange}
                openEnquiryModal={openEnquiryModal}
              />
            )}
            {activeTab === 'about' && (
              <AboutSection setActiveTab={handleTabChange} />
            )}
            {activeTab === 'academics' && (
              <AcademicsSection
                setActiveTab={handleTabChange}
                openEnquiryModal={openEnquiryModal}
              />
            )}
            {activeTab === 'facilities' && (
              <FacilitiesSection setActiveTab={handleTabChange} />
            )}
            {activeTab === 'student-life' && (
              <StudentLifeSection setActiveTab={handleTabChange} />
            )}
            {activeTab === 'gallery' && (
              <GallerySection setActiveTab={handleTabChange} />
            )}
            {activeTab === 'admissions' && (
              <AdmissionsSection setActiveTab={handleTabChange} />
            )}
            {activeTab === 'contact' && (
              <ContactSection setActiveTab={handleTabChange} />
            )}
            {activeTab === 'presence' && (
              <PresenceSection setActiveTab={handleTabChange} />
            )}
          </>
        ) : (
          /* Full Site Overview showing all pages sequentially */
          <div className="space-y-16 pb-20">
            <section id="home-view" className="border-b border-gray-200 pb-10">
              <HomeSection
                setActiveTab={handleTabChange}
                openEnquiryModal={openEnquiryModal}
              />
            </section>

            <section id="about-view" className="border-b border-gray-200 pb-10">
              <AboutSection setActiveTab={handleTabChange} />
            </section>

            <section id="academics-view" className="border-b border-gray-200 pb-10">
              <AcademicsSection
                setActiveTab={handleTabChange}
                openEnquiryModal={openEnquiryModal}
              />
            </section>

            <section id="facilities-view" className="border-b border-gray-200 pb-10">
              <FacilitiesSection setActiveTab={handleTabChange} />
            </section>

            <section id="student-life-view" className="border-b border-gray-200 pb-10">
              <StudentLifeSection setActiveTab={handleTabChange} />
            </section>

            <section id="gallery-view" className="border-b border-gray-200 pb-10">
              <GallerySection setActiveTab={handleTabChange} />
            </section>

            <section id="admissions-view" className="border-b border-gray-200 pb-10">
              <AdmissionsSection setActiveTab={handleTabChange} />
            </section>

            <section id="contact-view" className="border-b border-gray-200 pb-10">
              <ContactSection setActiveTab={handleTabChange} />
            </section>

            <section id="presence-view" className="border-b border-gray-200 pb-10">
              <PresenceSection setActiveTab={handleTabChange} />
            </section>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={handleTabChange} />

      {/* Enquiry Modal */}
      <EnquiryModal isOpen={isEnquiryModalOpen} onClose={closeEnquiryModal} />
    </div>
  );
}
