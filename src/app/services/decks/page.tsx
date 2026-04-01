"use client";

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AssociationsAndSuppliers } from '@/components/AssociationsAndSuppliers'
import { useState, useEffect } from 'react'
import Link from 'next/link'

// Image Data Structure
interface ImageItem {
  src: string
  alt: string
  category: 'composite' | 'wood' | 'vinyl' | 'other'
}

// 1. Manually list your top gallery images here for the best performance/SEO
const deckImages: ImageItem[] = [
  { src: '/assets/images/Decks/Composite Decks/Timbertech-Driftwood.jpg', alt: 'TimberTech Driftwood Composite Deck', category: 'composite' },
  { src: '/assets/images/Decks/Composite Decks/Tigerwood-and-mocha-2.jpg', alt: 'Tigerwood and Mocha Composite Deck', category: 'composite' },
  { src: '/assets/images/Decks/Wood Decks/Large-outdoor-seating-area-with-Custom-Cedar-privacy-wall.jpg', alt: 'Cedar Wood Deck with Privacy Wall', category: 'wood' },
  { src: '/assets/images/Decks/Composite Decks/Timbertech-Terrain-deck-in-Brown-Oak-trim-and-Sandy-Birch-surface.jpg', alt: 'TimberTech Terrain Deck Calgary', category: 'composite' },
  // Add more paths here following the same pattern
];

export default function DecksGallery() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [displayedImages, setDisplayedImages] = useState<ImageItem[]>(deckImages)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxSlide, setLightboxSlide] = useState(0)
  const [lightboxAnimation, setLightboxAnimation] = useState('visible')

  // Handle Filtering
  useEffect(() => {
    if (activeFilter === 'all') {
      setDisplayedImages(deckImages)
    } else {
      setDisplayedImages(deckImages.filter(img => img.category === activeFilter))
    }
  }, [activeFilter])

  // Lightbox Logic
  const openLightbox = (index: number) => {
    setLightboxSlide(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  }

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'visible';
  }

  const nextSlide = () => setLightboxSlide((prev) => (prev + 1) % displayedImages.length);
  const prevSlide = () => setLightboxSlide((prev) => (prev === 0 ? displayedImages.length - 1 : prev - 1));

  return (
    <main>
      <Header />
      
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center">
        <img 
          src="/assets/images/Decks/Composite Decks/Timbertech-Terrain-deck-in-Brown-Oak-trim-and-Sandy-Birch-surface.jpg"
          alt="Decking Services Calgary"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />        
        <div className="relative z-10 mt-64 text-center">
          <div className="inline-block bg-busy-green rounded py-3 mx-4 px-4 lg:px-8 text-white font-medium">
            Affordable Top Quality Decks and Fences
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <h1 className="text-center text-5xl lg:text-6xl font-primary mb-12 text-text-dark">Decking Services</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6 text-gray-500 leading-relaxed font-text text-lg">
              <p>At <strong>Busy Beaver Construction</strong>, all of our decks are designed with the customer's preferences and needs in mind. The ideal deck should fit the aesthetic style of the house and coincide with your backyard layout.</p>
              <p>We install decks using various types of products including Pressure Treated wood, Cedar, Composite/PVC, and Vinyl. As a <strong>Platinum Timbertech Installer</strong>, we demonstrate leading expertise in the market.</p>
              <p className="text-beaver-red font-bold">Our gallery of past projects offers useful ideas for your upcoming project.</p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <img src="/assets/images/Decks/Wood Decks/Large-outdoor-seating-area-with-Custom-Cedar-privacy-wall.jpg" className="rounded shadow-md h-64 w-full object-cover" alt="Custom Wood Deck" />
              <img src="/assets/images/Decks/Composite Decks/Timbertech-Terrain-deck-in-Brown-Oak-trim-and-Sandy-Birch-surface.jpg" className="rounded shadow-md h-64 w-full object-cover" alt="Composite Deck" />
            </div>
          </div>

          <h2 className="text-center text-5xl font-primary mb-8">Deck Gallery</h2>
          
          {/* Filters */}
          <div className="flex justify-center flex-wrap gap-2 mb-12">
            {['all', 'composite', 'wood', 'vinyl'].map(id => (
              <button
                key={id}
                onClick={() => setActiveFilter(id)}
                className={`px-6 py-2 rounded-full uppercase text-xs font-bold transition-all ${activeFilter === id ? 'bg-beaver-green text-black' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {id} Decks
              </button>
            ))}
          </div>
          
          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedImages.map((image, index) => (
              <div key={index} className="group cursor-pointer" onClick={() => openLightbox(index)}>
                <div className="overflow-hidden rounded-lg shadow-md aspect-video">
                  <img src={image.src} alt={image.alt} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                </div>
                <p className="mt-3 text-sm text-gray-500 font-text italic">{image.alt}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link href="/estimate" className="bg-beaver-green text-black px-10 py-4 uppercase font-bold rounded hover:brightness-110 transition-all font-accent inline-block">
              Get Free Estimate
            </Link>
          </div>
        </div>
      </section>
      
      <section className="py-10 bg-dark-section text-white text-center">
        <h2 className="text-4xl md:text-5xl font-bold uppercase italic font-secondary">WE DO <span className="text-beaver-red">DAM</span> GOOD WORK</h2>
      </section>
      
      <AssociationsAndSuppliers />
      <Footer />
      
      {/* Simple Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center p-4">
          <button onClick={closeLightbox} className="absolute top-5 right-5 text-white text-4xl">&times;</button>
          <button onClick={prevSlide} className="absolute left-5 text-white text-4xl font-bold">‹</button>
          <img src={displayedImages[lightboxSlide].src} className="max-h-full max-w-full rounded shadow-2xl" alt="Gallery Preview" />
          <button onClick={nextSlide} className="absolute right-5 text-white text-4xl font-bold">›</button>
          <p className="absolute bottom-10 text-white font-text">{displayedImages[lightboxSlide].alt}</p>
        </div>
      )}
    </main>
  )
}