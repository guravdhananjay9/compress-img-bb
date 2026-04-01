"use client";

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AssociationsAndSuppliers } from '@/components/AssociationsAndSuppliers'
import { useState, useEffect } from 'react'
import Link from 'next/link'

// Image Data Structure for Calgary SEO
interface ImageItem {
  src: string
  alt: string
}

// DEFINED LANDSCAPING IMAGES
// Next.js requires explicit paths for pre-rendering.
const LANDSCAPING_IMAGES: ImageItem[] = [
  { src: '/assets/images/Landscaping/IMG_20250411_134924 (3).jpg', alt: 'Professional landscape design with decorative garden beds' },
  { src: '/assets/images/Landscaping/IMG_20250411_134924 (11).jpg', alt: 'Complete backyard landscape transformation Calgary' },
  { src: '/assets/images/Landscaping/IMG_20250411_134926 (2).jpg', alt: 'Custom residential landscaping with stone work' },
  // Add any additional paths from your Landscaping folder here
];

export default function LandscapingGallery() {
  const [displayedImages, setDisplayedImages] = useState<ImageItem[]>(LANDSCAPING_IMAGES)
  const [lightbox, setLightbox] = useState<{ isOpen: boolean; index: number }>({ isOpen: false, index: 0 });

  // Lightbox functions
  const openLightbox = (index: number) => {
    setLightbox({ isOpen: true, index });
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightbox({ ...lightbox, isOpen: false });
    document.body.style.overflow = 'visible';
  };

  const nextSlide = () => setLightbox(prev => ({ ...prev, index: (prev.index + 1) % displayedImages.length }));
  const prevSlide = () => setLightbox(prev => ({ ...prev, index: (prev.index === 0 ? displayedImages.length - 1 : prev.index - 1) }));

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <img 
          src="/assets/images/Landscaping/IMG_20250411_134924 (3).jpg"
          alt="Custom residential landscaping design by Busy Beaver Construction Calgary"
          className="absolute inset-0 w-full h-full object-cover brightness-50"
          fetchPriority="high"
        />        
        <div className="relative z-10 mt-32 text-center px-4">
          <div className="inline-block bg-busy-green rounded py-3 px-8 shadow-lg">
            <p className="text-white text-base font-medium">Transform Your Outdoor Environment</p>
          </div>
          <h1 className="text-5xl md:text-7xl font-primary text-white text-shadow mt-4">Landscaping Services</h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
            <div className="space-y-6 text-lg text-gray-500 leading-relaxed font-text">
              <p>
                At <strong>Busy Beaver Construction</strong>, we provide comprehensive landscaping services designed to enhance the beauty and functionality of your outdoor spaces. 
                Our team brings creativity and expertise to every project, from new installations to full renovations.
              </p>
              <p>
                The ideal landscape should complement your home's architecture while reflecting your personal style. 
                Our professional services transform your property into an inviting outdoor retreat that adds significant value to your Calgary home.
              </p>
              <p>
                We offer solutions including <strong>hardscaping</strong> (walkways, patios, retaining walls) and <strong>softscaping</strong> (trees, shrubs, and perennials) 
                that thrive in Calgary's unique climate.
              </p>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              <img 
                src="/assets/images/Landscaping/IMG_20250411_134924 (3).jpg" 
                alt="Landscape design with garden beds" 
                className="rounded shadow-md h-64 w-full object-cover" 
              />
              <img 
                src="/assets/images/Landscaping/IMG_20250411_134924 (11).jpg" 
                alt="Backyard landscape transformation" 
                className="rounded shadow-md h-64 w-full object-cover" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-4xl lg:text-5xl font-primary mb-12">Landscaping Gallery</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedImages.map((image, index) => (
              <div 
                key={index} 
                className="group cursor-pointer bg-white rounded-lg shadow-sm hover:shadow-xl transition-all overflow-hidden"
                onClick={() => openLightbox(index)}
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                    loading="lazy"
                  />
                </div>
                <div className="p-4 border-t border-gray-100">
                  <p className="text-sm text-gray-500 italic font-text">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <p className="mb-6 text-gray-700 font-text">
              Looking to enhance your outdoor space? Contact us for a professional landscaping consultation.
            </p>
            <Link 
              href="/estimate" 
              className="inline-block px-10 py-4 bg-beaver-green text-black font-bold uppercase rounded hover:brightness-110 transition-all font-accent shadow-lg"
            >
              GET FREE ESTIMATE
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 bg-dark-section text-white text-center">
        <h2 className="text-4xl md:text-5xl font-bold uppercase italic font-secondary tracking-wide">
          WE DO <span className="text-beaver-red underline">DAM</span> GOOD WORK
        </h2>
      </section>

      <AssociationsAndSuppliers />
      <Footer />

      {/* Lightbox */}
      {lightbox.isOpen && (
        <div className="fixed inset-0 bg-black/95 z-[999] flex items-center justify-center p-4">
          <button onClick={closeLightbox} className="absolute top-8 right-8 text-white text-5xl hover:text-beaver-green transition-colors">&times;</button>
          <button onClick={prevSlide} className="absolute left-4 md:left-10 text-white text-6xl p-4 hover:text-beaver-green">‹</button>
          
          <div className="max-w-5xl w-full flex flex-col items-center">
            <img src={displayedImages[lightbox.index].src} className="max-h-[80vh] w-auto shadow-2xl rounded" alt="Preview" />
            <p className="text-white mt-6 font-text text-xl italic text-center px-4">{displayedImages[lightbox.index].alt}</p>
          </div>

          <button onClick={nextSlide} className="absolute right-4 md:right-10 text-white text-6xl p-4 hover:text-beaver-green">›</button>
        </div>
      )}
    </main>
  )
}