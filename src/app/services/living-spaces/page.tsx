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

// MANUALLY MAPPED IMAGES (Exact matches from your "Other" folder)
const LIVING_SPACES_IMAGES: ImageItem[] = [
  { src: '/assets/images/Other/Living Spaces/Custom-cabinets-in-Cedar-to-accommodate-homeowners-BBQ-.jpg', alt: 'Custom cabinets in Cedar to accommodate homeowners BBQ' },
  { src: '/assets/images/Other/Living Spaces/Outdoor-covered-Living-Space-on-Mahogany-lake.jpeg', alt: 'Outdoor covered Living Space on Mahogany lake' },
  { src: '/assets/images/2020/04/20190911_210311.jpg', alt: 'Custom covered deck with integrated planter boxes' },
  { src: '/assets/images/2020/04/IMG_2332.jpg', alt: 'Multi level outdoor living space' },
  { src: '/assets/images/2020/04/IMG_2350.jpg', alt: 'Custom deck with integrated water feature' },
];

export default function LivingSpacesGallery() {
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

  const goToPrevSlide = () => setLightboxSlide(prev => (prev === 0 ? LIVING_SPACES_IMAGES.length - 1 : prev - 1));
  const goToNextSlide = () => setLightboxSlide(prev => (prev + 1) % LIVING_SPACES_IMAGES.length);

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center">
        <img 
          src="/assets/images/Decks/Composite Decks/Azek-Vintage-Walnut.jpg"
          alt="Azek Vintage Walnut composite deck and outdoor living space by Busy Beaver Construction Calgary"
          className="absolute inset-0 w-full h-full object-cover object-top"
          fetchPriority="high"
        />        
        <div className="relative z-10 mt-64 text-center">
          <div className="inline-block bg-busy-green rounded py-3 mx-4 px-4 lg:px-8">
            <p className="text-white text-base font-medium rounded">Transform Your Outdoor Space Into A Living Space</p>
          </div>
        </div>
      </section>

      {/* Content Section - ALL TEXT MATCHES OLD VERSION */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center mb-8 md:mb-14">
            <h1 className="text-center text-5xl lg:text-6xl font-primary">Living Spaces Development Services</h1>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="space-y-6 text-base text-gray-500 leading-relaxed">
              <p>
                An outdoor living space is one that should allow you to extend your entertaining and living space from inside the home into the backyard. 
                We understand that the design of your outdoor living space should reflect your needs. It should be a functional space that offers both 
                privacy and comfortability for entertaining or relaxing.
              </p>
              
              <p>
                With more clients looking to take entertaining outside, we are becoming more creative in building outdoor living spaces.
              </p>
              
              <h3 className="text-xl font-bold mt-8 mb-4 text-black">Outdoor Living Spaces can include:</h3>
              
              <ul className="list-disc pl-12 space-y-4">
                <li>
                  <p><strong>Pergolas</strong> – Pergolas bring shade and privacy so homeowners can bring outdoor dining and entertainment into their backyard. 
                  They can be attached to your home, or detached to create shelter over an outdoor hot tub or seating area.</p>
                </li>
                
                <li>
                  <p><strong>Privacy Walls/Trellis</strong> – Privacy walls create additional privacy and add a wind block so your outdoor space can be 
                  enjoyed on those cooler evenings. Whether it be designed in wood or metal, a privacy wall or trellis creates a beautiful 
                  backdrop for outdoor living spaces.</p>
                </li>
                
                <li>
                  <p><strong>Benches/Planter Boxes</strong> – Built in benches and planter boxes are a great feature to define the perimeter of the deck. 
                  Benches can be used to substitute for a railing, and add extra seating to a deck without taking up added space. Benches and planter 
                  boxes are usually made with the same material as the deck surface. Whether they be built-in, or free standing, they give your outdoor 
                  space functionality, character and color.</p>
                </li>
                
                <li>
                  <p><strong>Lighting</strong> – Choosing the right outdoor lighting with help beautify your space, and makes is a useful gathering place 
                  any time of the day, year round. The outdoor lighting options are limitless, whether it be LED post lighting in railing, lighting in 
                  the deck surface, or accent lighting on the stairs. LED options come in several colors choices, where you have the option to change 
                  the color from your phone based on the mood you want to set.</p>
                </li>
                
                <li>
                  <p><strong>Outdoor Kitchens</strong> – A fully equipped outdoor living space with a kitchen, dining area and comfortable seating can be 
                  as perfect for large gatherings as it is for small. An outdoor kitchen can be something as simple as a BBQ with built-in cabinets, or 
                  as large of an investment as you would put into creating an indoor kitchen.</p>
                </li>
                
                <li>
                  <p><strong>Hot tubs/pools</strong> – The addition of a hot tub to your backyard can add years of enjoyment to your outdoor living space. 
                  A hot tub or swim spa can be integrated into your deck or landscape so it's functional and fits attractively into your design scheme.</p>
                </li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <div className="overflow-hidden h-[460px] md:h-[550px]">
                <img src="/assets/images/2020/04/20190911_210311.jpg" alt="Custom covered deck Busy Beaver Construction Calgary" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden h-[280px] md:h-[300px]">
                <img src="/assets/images/2020/04/IMG_2332.jpg" alt="Multi-level outdoor living space Calgary" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden h-[280px] md:h-[300px]">
                <img src="/assets/images/2020/04/IMG_2350.jpg" alt="Custom deck with water feature Calgary" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center mb-8 md:mb-14">
            <h1 className="text-center text-5xl lg:text-6xl font-primary">Living Spaces Gallery</h1>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {LIVING_SPACES_IMAGES.map((image, index) => (
              <div key={index} className="overflow-hidden rounded shadow-lg bg-white cursor-pointer" onClick={() => openLightbox(index)}>
                <div className="h-[280px] md:h-[320px]">
                  <img src={image.src} alt={image.alt} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-500">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="mb-6 text-gray-700">Interested in creating your own outdoor living space? Contact us to discuss your vision and get a free estimate.</p>
            <Link href="/estimate" className="inline-block px-6 py-3 bg-beaver-green text-black font-medium rounded hover:brightness-110 transition-all">
              GET FREE ESTIMATE
            </Link>
          </div>
        </div>
      </section>
      
      <section className="py-10 bg-gray-900 text-white text-center">
        <h2 className="text-4xl md:text-5xl font-bold tracking-wide">WE DO <span className="text-red-600">DAM</span> GOOD WORK</h2>
      </section>
      
      <AssociationsAndSuppliers />
      <Footer />
      
      {/* Lightbox */}
      {lightboxOpen && mounted && (
        <div className="fixed inset-0 bg-black z-[999] flex items-center justify-center p-4">
          <div className="absolute inset-0" onClick={closeLightbox} />
          <button onClick={closeLightbox} className="absolute top-10 right-10 text-white text-5xl hover:text-beaver-green z-50">&times;</button>
          
          <button onClick={(e) => { e.stopPropagation(); goToPrevSlide(); }} className="absolute left-4 md:left-10 text-white text-6xl hover:text-beaver-green z-50">‹</button>
          
          <div className="max-w-5xl w-full flex flex-col items-center relative z-40">
            <img src={LIVING_SPACES_IMAGES[lightboxSlide].src} className="max-h-[80vh] w-auto shadow-2xl" alt="Preview" />
            <p className="text-white mt-6 font-text text-xl italic text-center px-4">{LIVING_SPACES_IMAGES[lightboxSlide].alt}</p>
          </div>

          <button onClick={(e) => { e.stopPropagation(); goToNextSlide(); }} className="absolute right-4 md:right-10 text-white text-6xl hover:text-beaver-green z-50">›</button>
        </div>
      )}
    </main>
  )
}