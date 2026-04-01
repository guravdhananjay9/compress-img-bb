"use client";

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

interface NavItemProps {
  href: string
  label: string
  hasChildren?: boolean
  onClick?: () => void
  isMobile?: boolean
  isTabletLandscape?: boolean
  dropdownItems?: {href: string; label: string}[]
}

function NavItem({ href, label, hasChildren = false, onClick, isMobile = false, isTabletLandscape = false, dropdownItems = [] }: NavItemProps) {
  const pathname = usePathname()
  const isActive = pathname === href
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  const toggleDropdown = (e: React.MouseEvent) => {
    if (isMobile && hasChildren) {
      e.preventDefault()
      setIsDropdownOpen(!isDropdownOpen)
    }
  }

  return (
    <li className={cn("relative group", isMobile && "w-full")}>
      <Link 
        href={href} 
        className={cn(
          "hover:text-gray-600 py-2 block uppercase relative font-secondary",
          isActive ? "text-[#4caf50] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[3px] after:bg-black" : 
            "after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[3px] after:bg-black after:transition-all after:duration-300 hover:after:w-full",
          hasChildren && "flex items-center",
          isMobile ? "text-black text-xl px-0" : 
            isTabletLandscape ? "text-black text-sm px-2" : 
            "text-black text-sm md:text-md lg:text-lg px-4"
        )}
        onClick={(e) => {
          if (isMobile && hasChildren) {
            toggleDropdown(e)
          } else if (onClick) {
            onClick()
          }
        }}
      >
        {label}
        {hasChildren && (
          <svg className={cn("w-4 h-4 ml-1 mt-0.5 transition-transform duration-300", 
                            isMobile && isDropdownOpen && "transform rotate-180")} 
               fill="none" 
               stroke="currentColor" 
               viewBox="0 0 24 24" 
               xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        )}
      </Link>

      {!isMobile && hasChildren && dropdownItems.length > 0 && (
        <div className="absolute left-0 mt-0 w-56 origin-top-left bg-beaver-green rounded-b-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
          <div className="py-1">
            {dropdownItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="block px-4 py-2 text-sm text-gray-800 hover:bg-beaver-green/10 hover:text-white"
                onClick={onClick}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {isMobile && hasChildren && dropdownItems.length > 0 && (
        <div 
          className={cn(
            "bg-header-green/90 overflow-hidden transition-all duration-300 ease-in-out pl-4",
            isDropdownOpen ? "max-h-[500px] mt-2 mb-2" : "max-h-0"
          )}
        >
          {dropdownItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="block py-2 text-base text-gray-800 hover:text-beaver-green"
              onClick={onClick}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </li>
  )
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [windowWidth, setWindowWidth] = useState(0)
  const [isPortrait, setIsPortrait] = useState(false)
  
  const serviceGalleryItems = [
    { href: '/services/decks', label: 'Decks' },
    { href: '/services/pergolas-and-privacy-walls', label: 'Pergolas & Privacy Walls' },
    { href: '/services/living-spaces', label: 'Living Spaces' },
    { href: '/services/railings', label: 'Railings' },
    { href: '/services/fences', label: 'Fences' },
    { href: '/services/landscaping', label: 'Landscaping' }
  ]
  
  useEffect(() => {
    setMounted(true)
    setWindowWidth(window.innerWidth)
    setIsPortrait(window.matchMedia('(orientation: portrait)').matches)

    const handleResize = () => {
      setWindowWidth(window.innerWidth)
      setIsPortrait(window.matchMedia('(orientation: portrait)').matches)
    }
    
    window.addEventListener('resize', handleResize)
    window.addEventListener('orientationchange', handleResize)
    
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('orientationchange', handleResize)
    }
  }, [])
  
  const isMobile = mounted ? (windowWidth < 1024 || isPortrait) : false
  const isTabletLandscape = mounted ? (!isPortrait && windowWidth >= 1024 && windowWidth <= 1800) : false
  
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen)
  const closeMobileMenu = () => setMobileMenuOpen(false)

  // Calculate logo width directly
  let logoWidth = 475;
  if (mounted) {
      if (isMobile) logoWidth = 250;
      else if (isTabletLandscape) logoWidth = 300;
  } else {
      logoWidth = 300; 
  }
  
  return (
    <header className="sticky top-0 z-50 bg-header-green text-white shadow-md relative">
      <div className="header-container">
        
        {/* === DESKTOP HEADER === */}
        <div className="hidden lg:flex justify-between items-center w-full">
          <div className="flex-shrink-0 flex flex-col">
            <Link href="/" className="flex items-center" onClick={closeMobileMenu}>
              <img 
                src="/assets/images/2020/03/busy-beaver-logo.png" 
                alt="Busy Beaver Construction Logo" 
                width={logoWidth}
                height={40}
                className="h-auto pl-4"
              />
            </Link>
            <Link 
              href="/services/landscaping" 
              className="bg-[#e10e19] text-white text-center rounded py-1 px-2 mt-1 mx-4 text-sm lg:text-lg font-bold hover:brightness-110 transition-all"
              onClick={closeMobileMenu}
            >
              Also Landscaping Expert: See Our Work
            </Link>
          </div>
          
          <nav className="ml-auto">
            <ul className="flex">
              <NavItem href="/about-us" label="About Us" isTabletLandscape={isTabletLandscape} />
              <NavItem 
                href="/services" 
                label="Services & Gallery" 
                hasChildren={true} 
                isTabletLandscape={isTabletLandscape}
                dropdownItems={serviceGalleryItems}
              />
              <NavItem href="/testimonials" label="Reviews" isTabletLandscape={isTabletLandscape} />
              <NavItem href="/estimate" label="Online Calculator" isTabletLandscape={isTabletLandscape} />
              <NavItem href="/appointment" label="Book FREE Estimate" isTabletLandscape={isTabletLandscape} />
            </ul>
          </nav>
          
          <div className="ml-8 mr-auto flex flex-col items-center">
            <a href="tel:4032865400" className={`text-beaver-red font-bold inline-block transform hover:scale-110 transition-all duration-300 ${isTabletLandscape ? 'text-sm' : 'text-sm lg:text-lg'}`}>
              CALL US (403) 286-5400
            </a>
            <a 
              href="https://www.financeit.ca/en/direct/payment-plan/YT0zMDg2NzMmbD0mcD1wWFE5Y0s0SklWd21tbjhjbTRheUlnJnM9MCZ2PTE=/apply?slug=mRNk6A" 
              className="bg-[#e10e19] text-white text-center rounded py-1 px-2 mt-1 text-lg font-bold hover:brightness-110 transition-all"
              target="_blank"
              rel="noopener noreferrer"
            >
              Finance your Project
            </a>
          </div>
        </div>

        {/* === MOBILE HEADER === */}
        <div className="flex lg:hidden justify-between items-center w-full">
          <div className="flex-shrink-0 flex flex-col">
            <Link href="/" className="flex items-center" onClick={closeMobileMenu}>
              <img 
                src="/assets/images/2020/03/busy-beaver-logo.png" 
                alt="Busy Beaver Construction Logo" 
                width={logoWidth}
                height={40}
                className="h-auto pl-4"
              />
            </Link>
            <Link 
              href="/services/landscaping" 
              className="bg-[#e10e19] text-white text-center rounded py-1 px-2 mt-1 mx-4 text-sm lg:text-lg font-bold hover:brightness-110 transition-all"
              onClick={closeMobileMenu}
            >
              Also Landscaping Expert: See Our Work
            </Link>
          </div>
          <div className="flex flex-col items-end">
            <button className="z-50 p-2 pr-4 text-white" onClick={toggleMobileMenu} aria-label="Toggle menu" aria-expanded={mobileMenuOpen}>
              {mobileMenuOpen ? (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* === MOBILE DROPDOWN MENU === */}
      <div className={cn("lg:hidden absolute left-0 top-full w-full bg-header-green overflow-hidden transition-all duration-300 ease-in-out shadow-2xl", mobileMenuOpen ? "max-h-[800px] border-t border-white/20 opacity-100" : "max-h-0 opacity-0")}>
        <nav className="container mx-auto px-4 py-4">
          <ul className="flex flex-col space-y-4">
            <NavItem href="/about-us" label="About Us" onClick={closeMobileMenu} isMobile={true} isTabletLandscape={isTabletLandscape} />
            <NavItem href="/services" label="Services & Gallery" hasChildren={true} onClick={closeMobileMenu} isMobile={true} isTabletLandscape={isTabletLandscape} dropdownItems={serviceGalleryItems} />
            <NavItem href="/testimonials" label="Reviews" onClick={closeMobileMenu} isMobile={true} isTabletLandscape={isTabletLandscape} />
            <NavItem href="/estimate" label="Online Calculator" onClick={closeMobileMenu} isMobile={true} isTabletLandscape={isTabletLandscape} />
            <NavItem href="/appointment" label="Book FREE Estimate" onClick={closeMobileMenu} isMobile={true} isTabletLandscape={isTabletLandscape} />
            <li className="pt-4 border-t border-white/20">
              <a href="tel:4032865400" className="text-[#e10e19] text-xl font-bold hover:text-red-700 block py-2" onClick={closeMobileMenu}>
                CALL US (403) 286-5400
              </a>
              <a href="https://www.financeit.ca/en/direct/payment-plan/YT0zMDg2NzMmbD0mcD1wWFE5Y0s0SklWd21tbjhjbTRheUlnJnM9MCZ2PTE=/apply?slug=mRNk6A" className="bg-[#e10e19] text-white text-center py-2 px-4 mt-2 text-sm font-bold rounded hover:brightness-110 transition-all block w-fit" target="_blank" rel="noopener noreferrer" onClick={closeMobileMenu}>
                Finance your Project
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}