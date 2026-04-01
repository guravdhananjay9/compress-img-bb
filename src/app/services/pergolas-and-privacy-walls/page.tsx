"use client";

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AssociationsAndSuppliers } from '@/components/AssociationsAndSuppliers'
import { useState, useEffect } from 'react'
import Link from 'next/link'

interface ImageItem {
  src: string
  alt: string
  type: 'pergola' | 'privacy-wall'
}

// MANUALLY MAPPED IMAGES
// Combine your Pergola and Privacy Wall images here.
const PERGOLA_WALL_IMAGES: ImageItem[] = [
  { src: '/assets/images/Pergola/Modern-Cedar-Pergoal-with-2x8-cross-beams-and-1x4-Cedar-rafters.jpg', alt: 'Modern Cedar Pergola', type: 'pergola' },
  { src: '/assets/images/Privacy Walls/Cedar-2x6-Horiztonal-slat-Privacy-wall.jpg', alt: 'Cedar 2x6 Horizontal Slat Privacy Wall', type: 'privacy-wall' },
  { src: '/assets/images/2020/04/IMG_2248.jpg', alt: 'Custom cedar pergola with integrated privacy wall', type: 'pergola' },
  // Add the rest of your /Pergola/ and /Privacy Walls/ image paths here
];

export default function PergolasAndPrivacyWallsGallery() {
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

  const goToPrevSlide = () => setLightboxSlide(prev => (prev === 0 ? PERGOLA_WALL_IMAGES.length - 1 : prev - 1));
  const goToNextSlide = () => setLightboxSlide(prev => (prev + 1) % PERGOLA_WALL_IMAGES.length);

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center">
        <img 
          src="/assets/images/Privacy Walls/Cedar-2x6-Horiztonal-slat-Privacy-wall.jpg"
          alt="Custom cedar 2x6 horizontal slat privacy wall installation by Busy Beaver Construction Calgary"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />        
        <div className="relative z-10 mt-64 text-center">
          <div className="inline-block bg-busy-green rounded py-3 mx-4 px-4 lg:px-8">
            <p className="text-white text-base font-medium rounded">Quality Workmanship That Ensures Lasting Value</p>
          </div>
        </div>
      </section>

      {/* Content Section - ALL TEXT MATCHES OLD VERSION EXACTLY */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center mb-8 md:mb-14">
            <h1 className="text-center text-5xl lg:text-6xl font-primary">Pergola and Privacy Wall Services</h1>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="space-y-6 text-base text-gray-500 leading-relaxed">
              <p>
                Pergolas are free standing structures placed on a deck or within your backyard landscape. From a simple shade 
                structure to a more elaborate and decorative statement feature, a pergola is a great enhancement to any outdoor space.
              </p>
              
              <p>
                A well designed pergola is a place you should feel comfortable, and offer privacy and a shaded area for you to 
                enjoy or entertain in the outdoors. A pergola is not only functional but should also be an extension of your 
                outdoor living space.
              </p>
              
              <p>
                Pergolas are custom built to suit the homeowner's needs, and have endless design opportunities. They are generally 
                made from Cedar or Pressure Treated wood. Cedar is a naturally stunning wood, and widely used for decorative 
                structures. It's naturally rot resistant, and aesthetically gives you a more rustic and natural look. When budget 
                is a factor, Pressure Treated wood is the best choice, as Cedar and other hardwoods would be on the higher end of 
                cost. While Pressure Treated wood is indeed more cost effective, most homeowner may not find the look of it as 
                attractive. Staining your pergola will offer longevity, and aesthetically create a better appearance.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="overflow-hidden h-[320px] md:h-[530px]">
                <img 
                  src="/assets/images/2020/04/IMG_2248.jpg"
                  alt="Custom cedar pergola with integrated privacy wall for outdoor living space by Busy Beaver Construction Calgary"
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
            <h1 className="text-center text-5xl lg:text-6xl font-primary">Pergolas & Privacy Walls Gallery</h1>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {PERGOLA_WALL_IMAGES.map((image, index) => (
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
                  <p className="text-sm text-gray-500">
                    {image.alt} 
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="mb-6 text-gray-700">
              Ready to enhance your outdoor living space with a custom pergola or privacy wall? Contact us for a free estimate.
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
                src={PERGOLA_WALL_IMAGES[lightboxSlide].src}
                alt={PERGOLA_WALL_IMAGES[lightboxSlide].alt}
                className="max-w-full max-h-[80vh] object-contain shadow-2xl"
              />
              
              <div className="mt-6 bg-black/70 text-white py-2 px-4 rounded text-center max-w-lg">
                {PERGOLA_WALL_IMAGES[lightboxSlide].alt}
                <span className="ml-2 text-xs text-beaver-green">
                  ({PERGOLA_WALL_IMAGES[lightboxSlide].type === 'pergola' ? 'Pergola' : 'Privacy Wall'})
                </span>
              </div>
            </div>
          </div>

          <button onClick={(e) => { e.stopPropagation(); goToNextSlide(); }} className="absolute right-4 md:right-10 text-white text-6xl hover:text-beaver-green z-50">›</button>
        </div>
      )}
    </main>
  )
}