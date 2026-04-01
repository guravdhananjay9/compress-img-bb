"use client";

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AssociationsAndSuppliers } from '@/components/AssociationsAndSuppliers'
import { useState, useEffect } from 'react'
import Link from 'next/link'

// Types for images
interface ImageItem {
  src: string
  alt: string
}

// MANUALLY MAPPED FENCE IMAGES
// (Add all your fence image paths here following this pattern)
const FENCE_IMAGES: ImageItem[] = [
  { src: '/assets/images/Fence/Cedar-Custom-Horizontal-fence-1x6-_-1x2-pickets.jpg', alt: 'Custom Cedar Horizontal Fence' },
  { src: '/assets/images/2020/04/Decoartive-picket-top-Vinyl-Fence-Chestnut-Brown.jpg', alt: 'Decorative Picket Top Vinyl Fence Chestnut Brown' },
  { src: '/assets/images/2020/04/Beige-and-white-Lattice-Top-Vinyl-Fence.jpg', alt: 'Beige and White Lattice Top Vinyl Fence' },
  { src: '/assets/images/Fence/Cedar-Custom-fence-1x6-pickets-with-1x2-Horizontal-Custom-Lattice-top.jpg', alt: 'Cedar Fence with Custom Lattice Top' },
  // ... continue adding paths from your public/assets/images/Fence folder
];

export default function Fences() {
  const [displayedImages, setDisplayedImages] = useState<ImageItem[]>(FENCE_IMAGES)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxSlide, setLightboxSlide] = useState(0)

  // Lightbox functions
  const openLightbox = (index: number) => {
    setLightboxSlide(index)
    setLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }
  
  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = 'visible'
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center">
        <img 
          src="/assets/images/Fence/Cedar-Custom-fence-1x6-pickets-with-1x2-Horizontal-Custom-Lattice-top.jpg"
          alt="Custom Cedar Fence Calgary"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />        
        <div className="relative z-10 mt-64 text-center px-4">
          <div className="inline-block bg-busy-green rounded py-3 px-8 shadow-lg">
            <p className="text-white text-base font-medium">Designs To Fit Your Lifestyle</p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 md:py-20">
        <div className="container">
          <h1 className="text-center text-5xl lg:text-6xl font-primary mb-12 text-text-dark">Fences and Gate Services</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
            <div className="space-y-6 text-lg text-gray-500 leading-relaxed font-text">
              <p>
                A well designed fence enhances your landscape as a beautiful backdrop, and creates privacy and security for your backyard space. It adds value and curb appeal to your home's exterior.
              </p>
              <p>
                <strong>Wood</strong> – Our solid wood fences are built with the finest Pressure Treated or Cedar products. From standard vertical pickets (Fortress Style) to modern horizontal designs, the options are endless.
              </p>
              <p>
                <strong>Vinyl</strong> – Durable and virtually maintenance-free. Available in various colors to compliment any home exterior.
              </p>
              <p>
                <strong>Ornamental</strong> – We install the Ameristar Montage line, the leader in residential steel fencing, providing the elegant look of wrought-iron without the high maintenance.
              </p>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              <img src="/assets/images/Fence/Cedar-Custom-Horizontal-fence-1x6-_-1x2-pickets.jpg" alt="Horizontal Cedar Fence" className="rounded shadow-md h-64 w-full object-cover" />
              <img src="/assets/images/2020/04/Decoartive-picket-top-Vinyl-Fence-Chestnut-Brown.jpg" alt="Vinyl Fence Calgary" className="rounded shadow-md h-64 w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container">
          <h2 className="text-center text-4xl lg:text-5xl font-primary mb-12">Fence & Gate Gallery</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedImages.map((image, index) => (
              <div 
                key={index} 
                className="group cursor-pointer bg-white rounded-lg shadow-sm hover:shadow-xl transition-all overflow-hidden"
                onClick={() => openLightbox(index)}
              >
                <div className="aspect-video overflow-hidden">
                  <img src={image.src} alt={image.alt} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                </div>
                <div className="p-4 border-t border-gray-100">
                  <p className="text-sm text-gray-500 italic font-text">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* DAM GOOD WORK Section */}
      <section className="py-16 bg-dark-section text-white text-center">
        <h2 className="text-4xl md:text-5xl font-bold uppercase italic font-secondary">
          WE DO <span className="text-beaver-red underline">DAM</span> GOOD WORK
        </h2>
        <div className="mt-10">
          <Link href="/estimate" className="bg-beaver-green text-black px-10 py-4 font-bold uppercase rounded hover:brightness-110 transition-all font-accent inline-block">
            Get Free Estimate
          </Link>
        </div>
      </section>
      
      <AssociationsAndSuppliers />
      <Footer />
      
      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/95 z-[999] flex items-center justify-center p-4" onClick={closeLightbox}>
          <button className="absolute top-8 right-8 text-white text-5xl hover:text-beaver-green transition-colors">&times;</button>
          <img src={displayedImages[lightboxSlide].src} className="max-h-[80vh] w-auto shadow-2xl rounded" alt="Preview" />
          <p className="absolute bottom-10 text-white font-text text-xl italic text-center px-4">{displayedImages[lightboxSlide].alt}</p>
        </div>
      )}
    </main>
  )
}