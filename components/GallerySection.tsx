'use client';

import React, { useState } from 'react';
import { SubpageBanner } from './SubpageBanner';
import { X, ZoomIn } from 'lucide-react';
import Image from 'next/image';

interface GallerySectionProps {
  setActiveTab: (tab: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ setActiveTab }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryItems = [
    {
      id: 1,
      category: 'Events',
      title: 'Annual Function Dance',
      url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 2,
      category: 'Campus',
      title: 'School Campus Building',
      url: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 3,
      category: 'Activities',
      title: 'Classroom Interactive Session',
      url: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 4,
      category: 'Sports',
      title: 'Sports Day Athletics',
      url: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 5,
      category: 'Activities',
      title: 'Science Practical Lab',
      url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 6,
      category: 'Campus',
      title: 'Aerial View Grounds',
      url: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 7,
      category: 'Events',
      title: 'Cultural Festival',
      url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 8,
      category: 'Activities',
      title: 'Computer Lab Session',
      url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop',
    },
    {
      id: 9,
      category: 'Sports',
      title: 'Playground Outdoor Games',
      url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const categories = ['All', 'Events', 'Activities', 'Campus', 'Sports'];

  const filteredItems =
    activeFilter === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <div className="w-full">
      <SubpageBanner
        title="Gallery"
        breadcrumb="Gallery"
        bgImage="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1600&auto=format&fit=crop"
        setActiveTab={setActiveTab}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
          <h2 className="font-serif text-3xl font-bold text-[#581119]">
            Moments to Remember
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeFilter === cat
                  ? 'bg-[#701a23] text-white shadow'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item.url)}
              className="relative h-60 rounded-xl overflow-hidden shadow-md cursor-pointer group bg-gray-100"
            >
              <Image
                src={item.url}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div className="text-white flex items-center justify-between w-full">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#d4af37] font-semibold">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-sm font-bold">{item.title}</h3>
                  </div>
                  <ZoomIn className="w-5 h-5 text-[#d4af37]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-10">
          <button
            onClick={() => setActiveFilter('All')}
            className="bg-[#701a23] hover:bg-[#581119] text-white text-xs font-semibold px-6 py-2.5 rounded shadow transition-all"
          >
            View More Photos
          </button>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative max-w-4xl w-full max-h-[90vh] flex items-center justify-center">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-[#d4af37] p-2"
            >
              <X className="w-7 h-7" />
            </button>
            <div className="relative w-full h-[70vh] rounded-lg overflow-hidden">
              <Image
                src={selectedImage}
                alt="Enlarged view"
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
