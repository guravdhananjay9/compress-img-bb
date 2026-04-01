"use client";

import { useState, useEffect } from 'react'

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
  const [mounted, setMounted] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const duplicatedLogos = [...logos, ...logos, ...logos, ...logos]
  const totalWidth = logos.reduce((total, logo) => total + (logo.width || defaultLogoWidth), 0)
  const animationDuration = totalWidth / 50 

  // Hardcoded animation name - NO random strings. This guarantees Server and Client match perfectly.
  const staticAnimationName = "scroll-carousel-static"

  useEffect(() => {
    if (!mounted) return;

    const styleTag = document.createElement('style')
    styleTag.innerHTML = `
      @keyframes ${staticAnimationName} {
        0% { transform: translateX(0); }
        100% { transform: translateX(-${totalWidth}px); }
      }
    `
    document.head.appendChild(styleTag)
    return () => {
      if (document.head.contains(styleTag)) {
        document.head.removeChild(styleTag)
      }
    }
  }, [totalWidth, mounted])

  const containerStyle = {
    width: '100%',
    overflow: 'hidden',
    position: 'relative' as const,
    padding: '20px 0'
  }

  // We only apply the animation IF mounted. On the server, it is 'none'.
  const trackStyle = {
    display: 'flex',
    width: 'fit-content',
    animation: mounted ? `${staticAnimationName} ${animationDuration}s linear infinite` : 'none'
  }

  const getLogoStyle = (logo: PartnerLogo) => {
    const baseWidth = logo.width || defaultLogoWidth
    // Default to desktop scale (1) on the server.
    const scaleFactor = mounted && isMobile ? 0.6 : 1
    return {
      width: `${baseWidth * scaleFactor}px`,
      height: 'auto',
      flex: '0 0 auto',
      padding: '0 15px',
      objectFit: 'contain' as const,
    }
  }

  return (
    <div style={containerStyle}>
      <div style={trackStyle}>
        {duplicatedLogos.map((logo, index) => (
          <div key={`logo-${index}`} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img src={logo.src} alt={logo.alt} style={getLogoStyle(logo)} />
          </div>
        ))}
      </div>
    </div>
  )
}