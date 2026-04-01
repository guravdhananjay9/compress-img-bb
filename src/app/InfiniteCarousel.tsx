"use client";

import { useEffect, useRef, useState } from 'react'

export interface PartnerLogo {
  src: string
  alt: string
  width?: number 
}

export interface InfiniteCarouselProps {
  logos: PartnerLogo[]
  defaultLogoWidth?: number 
}

export function InfiniteCarousel({ logos, defaultLogoWidth = 180 }: InfiniteCarouselProps) {
  // We use a ref to target the div directly, bypassing React's style diffing
  const trackRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [mounted, setMounted] = useState(false)

  // 1. Safe Client-Side Mounting
  useEffect(() => {
    setMounted(true)
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // 2. Duplicate logos so it loops seamlessly
  const duplicatedLogos = [...logos, ...logos, ...logos, ...logos]

  // 3. Apply animation natively via the Browser API (Zero Hydration Risk)
  useEffect(() => {
    if (!mounted || !trackRef.current) return;

    // Calculate the width of ONE set of logos
    const singleSetWidth = logos.reduce((total, logo) => {
       const baseWidth = logo.width || defaultLogoWidth;
       const scale = isMobile ? 0.6 : 1;
       return total + (baseWidth * scale) + 30; // Add the 30px padding (15px per side)
    }, 0);

    // Native Browser Animation - React is completely unaware of this
    const animation = trackRef.current.animate(
      [
        { transform: 'translateX(0px)' },
        { transform: `translateX(-${singleSetWidth}px)` }
      ],
      {
        duration: (singleSetWidth / 50) * 1000, // Speed calculation in milliseconds
        iterations: Infinity,
        easing: 'linear'
      }
    );

    return () => animation.cancel(); // Cleanup on unmount
  }, [logos, defaultLogoWidth, isMobile, mounted]);

  // If not mounted yet, assume desktop scale to match Server HTML
  const currentScale = mounted && isMobile ? 0.6 : 1;

  return (
    <div style={{ width: '100%', overflow: 'hidden', position: 'relative', padding: '20px 0' }}>
      {/* Notice there is NO animation in the style prop anymore */}
      <div ref={trackRef} style={{ display: 'flex', width: 'max-content' }}>
        {duplicatedLogos.map((logo, index) => {
          const baseWidth = logo.width || defaultLogoWidth
          const finalWidth = baseWidth * currentScale

          return (
            <div 
              key={`logo-${index}`} 
              style={{ flex: '0 0 auto', padding: '0 15px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                style={{ width: `${finalWidth}px`, height: 'auto', objectFit: 'contain' }}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}