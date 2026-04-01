"use client";

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AssociationsAndSuppliers } from '@/components/AssociationsAndSuppliers'
import { useState, useEffect } from 'react'
import Link from 'next/link'

interface ImageItem {
  src: string
  alt: string
}

// MANUALLY MAPPED IMAGES
// I have added the ones from your code. Add the rest of your /Railing/ images here!
const RAILING_IMAGES: ImageItem[] = [
  { src: '/assets/images/Railing/Aluminum-picket-railing-in-Black.jpg', alt: 'Aluminum picket railing in Black' },
  { src: '/assets/images/2020/04/IMG_2240.jpg', alt: 'Custom aluminum picket railing on elevated deck' },
  { src: '/assets/images/2020/04/IMG_2335.jpg', alt: 'Premium black aluminum railings for multi-level deck' },
  // Add remaining paths from your Railing and Decks folders here
];

export default function RailingsGallery() {
  const [mounted, setMounted] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxSlide, setLightboxSlide] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openLightbox = (index: number) => {
    setLightboxSlide(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'visible';
  };

  const goToPrevSlide = () => setLightboxSlide(prev => (prev === 0 ? RAILING_IMAGES.length - 1 : prev - 1));
  const goToNextSlide = () => setLightboxSlide(prev => (prev + 1) % RAILING_IMAGES.length);

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center">
        <img 
          src="/assets/images/Railing/Aluminum-picket-railing-in-Black.jpg"
          alt="Black aluminum picket railings on custom deck by Busy Beaver Construction in Calgary"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />        
        <div className="relative z-10 mt-64 text-center">
          <div className="inline-block bg-busy-green rounded py-3 mx-4 px-4 lg:px-8">
            <p className="text-white text-base font-medium rounded">Calgary's Leading Custom Deck & Fence</p>
          </div>
        </div>
      </section>

      {/* Content Section - ALL TEXT MATCHES OLD VERSION EXACTLY */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center mb-8 md:mb-14">
            <h1 className="text-center text-5xl lg:text-6xl font-primary">Railings Services</h1>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="space-y-6 text-base text-gray-500 leading-relaxed">
              <p>
                Deck railing is like the icing on a cake, it's one of the final details to be added to your deck building project. 
                A guard system is generally required around the perimeter of any deck 24 inches above grade. Your railing can match 
                the material on your deck surface, or you can mix it up with a colorful aluminum railing.
              </p>
              
              <p>
                There are various deck railing materials to choose from, such as the following:
              </p>
              
              <p>
                <strong>Wood</strong> – A traditional choice, wood railings can be hand crafted easily, and generally built using 
                Pressure Treated wood or Cedar. Wood railings will require the most maintenance over other railing products, as it 
                will need painted or stained for longevity, but is the most budget friendly option.
              </p>
              
              <p>
                <strong>Composite</strong> – A great no maintenance option to be paired with a no maintenance deck. This type of 
                railing can withstand our changing temperatures, adds richness, and complements a composite/pvc or vinyl deck.
              </p>
              
              <p>
                <strong>Aluminum</strong> – The most commonly used railings would be aluminum. This type of railing requires very 
                little to no maintenance. Standard picket railing is widely used, as it's the most economical, but there are many 
                options for upgraded custom railings in Aluminum.
              </p>
              
              <p>
                <strong>Glass</strong> – Glass is very elegant and stylish, and is a great option when you want to see the views 
                your deck has to offer. The exterior frame and posts are generally made from aluminum, and glass options include; 
                clear, privacy, or smoked. Topless glass railings are on the higher end of the scale budget wise, but are widely 
                used when homeowners want a plane view of sight. Glass railings come in various heights to create a wind wall or 
                additional privacy.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="overflow-hidden h-[460px] md:h-[400px]">
                <img 
                  src="/assets/images/2020/04/IMG_2240.jpg"
                  alt="Custom aluminum picket railing on elevated deck by Busy Beaver Construction Calgary"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="overflow-hidden h-[320px] md:h-[400px]">
                <img 
                  src="/assets/images/2020/04/IMG_2335.jpg"
                  alt="Premium black aluminum railings for multi-level deck in Calgary by Busy Beaver Construction"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center mb-8 md:mb-14">
            <h1 className="text-center text-5xl lg:text-6xl font-primary">Railings Gallery</h1>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {RAILING_IMAGES.map((image, index) => (
              <div 
                key={index} 
                className="overflow-hidden rounded shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <div className="h-[280px] md:h-[320px]">
                  <img 
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-500">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="mb-6 text-gray-700">
              Looking for the perfect railing for your deck or outdoor space? Contact us to discuss options and get a free estimate.
            </p>
            <Link 
              href="/estimate" 
              className="inline-block px-6 py-3 bg-beaver-green text-black font-medium rounded hover:bg-beaver-green-dark hover:brightness-110 transition-all duration-300"
            >
              GET FREE ESTIMATE
            </Link>
          </div>
        </div>
      </section>
      
      <section className="py-10 bg-gray-900 text-white text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-wide">
          WE DO <span className="text-red-600">DAM</span> GOOD WORK
        </h2>
      </section>
      
      <AssociationsAndSuppliers />
      <Footer />
      
      {/* Lightbox */}
      {lightboxOpen && mounted && (
        <div className="fixed inset-0 bg-black z-[999] flex items-center justify-center p-4">
          <div className="absolute inset-0" onClick={closeLightbox} />
          <button onClick={closeLightbox} className="absolute top-10 right-10 text-white text-5xl hover:text-beaver-green z-50">&times;</button>
          
          <button onClick={(e) => { e.stopPropagation(); goToPrevSlide(); }} className="absolute left-4 md:left-10 text-white text-6xl hover:text-beaver-green z-50">‹</button>
          
          <div className="relative max-w-7xl w-full h-screen max-h-screen flex items-center justify-center p-4 z-40">
            <div className="relative w-full h-full flex flex-col items-center justify-center">
              <img
                src={RAILING_IMAGES[lightboxSlide].src}
                alt={RAILING_IMAGES[lightboxSlide].alt}
                className="max-w-full max-h-[80vh] object-contain shadow-2xl"
              />
              <div className="mt-6 bg-black/70 text-white py-2 px-4 rounded text-center max-w-lg">
                {RAILING_IMAGES[lightboxSlide].alt}
              </div>
            </div>
          </div>

          <button onClick={(e) => { e.stopPropagation(); goToNextSlide(); }} className="absolute right-4 md:right-10 text-white text-6xl hover:text-beaver-green z-50">›</button>
        </div>
      )}
    </main>
  )
}