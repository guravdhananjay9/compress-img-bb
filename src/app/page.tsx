"use client";

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { useState, useEffect } from 'react'
import { AssociationsAndSuppliers } from '@/components/AssociationsAndSuppliers'
import Link from 'next/link'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

// Feature section components
interface FeatureProps {
  title: string
  description: string
  icon?: string
  faIcon?: string
  iconSize?: string
  iconColor?: string
  titleClass?: string
  descriptionClass?: string
}

function Feature({
  title,
  description,
  icon,
  faIcon,
  iconSize = "text-7xl",
  iconColor = "black",
  titleClass = "text-base sm:text-lg md:text-xl font-bold uppercase pb-2 font-secondary",
  descriptionClass = "text-xs sm:text-sm md:text-base text-text-gray leading-relaxed font-text"
}: FeatureProps) {
  return (
    <div className="flex flex-col">
      <div className="text-center pb-5">
        <div className="mb-3 flex justify-center">
          {faIcon ? (
            <i className={`${faIcon} ${iconSize} ${iconColor}`}></i>
          ) : (
          <img 
            src={icon}
            alt={title}
            width={45}
            height={45}
          />
          )}
        </div>
        <h3 className={titleClass}>{title}</h3>
      </div>
      <p className={descriptionClass}>{description}</p>
    </div>
  )
}

// Blog section components
interface BlogPostProps {
  title: string
  image: string
  index: number
}

function BlogPost({ title, image, index }: BlogPostProps) {
  return (
    <div className="relative bg-white shadow-md hover:shadow-lg transition-shadow duration-300 h-full">
      <div className="relative h-[220px] overflow-hidden">
        <img 
          src={image}
          alt={title}
          className="object-cover w-full h-full border-8 border-white"
        />
      </div>
      <div className="pt-6 pb-5 px-5">
        <h3 className="text-base md:text-lg font-bold uppercase mb-3 text-text-dark font-secondary">
          {title}
        </h3>
        <Link 
          href={`/blog/${index}`} 
          className="text-beaver-green text-sm font-semibold uppercase hover:underline inline-flex items-center font-accent"
        >
          Read article: {title}
          <i className="fas fa-arrow-right text-xs ml-2"></i>
        </Link>
      </div>
    </div>
  )
}

export default function Home() {
  // Blog post data
  const blogPosts = [
    {
      title: "ADDING A DECK TO YOUR CALGARY HOME",
      image: "/assets/images/2020/04/MG_0061.jpg"
    },
    {
      title: "3 ADDITIONS TO TRANSFORM YOUR YARD",
      image: "/assets/images/2020/04/MG_0252.jpg"
    },
    {
      title: "HOW TO UPGRADE YOUR PATIO THIS SUMMER",
      image: "/assets/images/2020/04/MG_0857.jpg"
    }
  ]

  // Hero slideshow images
  const heroImages = [
    "/assets/images/Railing/Radiance-Rail.jpg",
    "/assets/images/Decks/Composite Decks/timbertech-composite-stock.jpg",
    "/assets/images/Decks/Composite Decks/Tigerwood-and-mocha-2.jpg",
    "/assets/images/Decks/Composite Decks/Timbertech-Driftwood.jpg"
  ]
  
  // Calgary Projects slideshow images
  const projectImages = [
    "/assets/images/Decks/Composite Decks/timbertech-composite-stock.jpg",
    "/assets/images/2020/04/deck-kevin-therese-0001211.jpg",
    "/assets/images/Decks/Composite Decks/Timbertech-Legacy-covered-deck-in-Tigerwood-surface-and-Pecan-skirting.jpg",
    "/assets/images/Decks/Composite Decks/Tigerwood-and-mocha-2.jpg",
    "/assets/images/Decks/Composite Decks/Timbertech-Driftwood.jpg",
    "/assets/images/Railing/Radiance-Rail.jpg",
    "/assets/images/Pergola/Modern-Cedar-Pergoal-with-2x8-cross-beams-and-1x4-Cedar-rafters.jpg",
    "/assets/images/Decks/Composite Decks/Timbertech-multi-level-deck-in-Dark-Hickory-trim-and-skirting.jpg",
    "/assets/images/2020/04/MG_0857.jpg",
    "/assets/images/2020/04/Pressure-Treated-deck-with-Flower-box-and-Faux-rock.jpg"
  ]
  
  // State for slideshows
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0)
  const [currentProjectSlide, setCurrentProjectSlide] = useState(0)
  
  // State for lightbox
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxSlide, setLightboxSlide] = useState(0)
  const [lightboxAnimation, setLightboxAnimation] = useState('entering')
  
  // BirdEye widget script loader
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'text/javascript'
    script.src = 'https://birdeye.com/embed/v7/174171571047515/9/9876543219915183'
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])
  
  // Handle project slideshow navigation
  const goToPrevSlide = () => {
    setCurrentProjectSlide((prev) => 
      prev === 0 ? projectImages.length - 1 : prev - 1
    )
  }
  
  const goToNextSlide = () => {
    setCurrentProjectSlide((prev) => 
      (prev + 1) % projectImages.length
    )
  }
  
  // Handle lightbox navigation
  const openLightbox = () => {
    setLightboxSlide(currentProjectSlide)
    setLightboxOpen(true)
    setLightboxAnimation('entering')
    setTimeout(() => setLightboxAnimation('visible'), 50)
    document.body.style.overflow = 'hidden'
  }
  
  const closeLightbox = () => {
    setLightboxAnimation('exiting')
    setTimeout(() => {
      setLightboxOpen(false)
      document.body.style.overflow = 'visible'
    }, 300)
  }
  
  const goToPrevLightboxSlide = () => {
    setLightboxSlide((prev) => 
      prev === 0 ? projectImages.length - 1 : prev - 1
    )
  }
  
  const goToNextLightboxSlide = () => {
    setLightboxSlide((prev) => 
      (prev + 1) % projectImages.length
    )
  }
  
  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return
      
      switch (e.key) {
        case 'ArrowLeft':
          goToPrevLightboxSlide()
          break
        case 'ArrowRight':
          goToNextLightboxSlide()
          break
        case 'Escape':
          closeLightbox()
          break
        default:
          break
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxOpen])
  
  // Auto-advance hero slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    
    return () => clearInterval(interval)
  }, [heroImages.length])

  // Contact form state
  const [contactForm, setContactForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  })
  const [contactSubmitting, setContactSubmitting] = useState(false)
  const [contactSubmitted, setContactSubmitted] = useState(false)
  const [contactError, setContactError] = useState<string | null>(null)

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setContactForm({ ...contactForm, [name]: value })
  }

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setContactSubmitting(true);
    setContactSubmitted(false);
    setContactError(null);
    
    try {
      const response = await fetch('https://us-central1-webvelopment-60532.cloudfunctions.net/busyBeaverContactForm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      
      const data = await response.json();
      
      if (data.success) {
        setContactSubmitted(true);
        setContactForm({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          message: ''
        });
        toast.success("Message sent successfully!");
      } else {
        setContactError('Failed to send message. Please try again later.');
        toast.error("Failed to send message. Please try again later.");
      }
    } catch (error) {
      setContactError('An error occurred. Please try again later.');
      toast.error("An error occurred. Please try again later.");
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <main>
      <Header />
      <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} closeOnClick pauseOnHover />

      {/* Hero Section */}
      <section className="relative bg-black">
        <div className="absolute inset-0 z-0">
          {heroImages.map((image, index) => (
            <div 
              key={index}
              className="relative h-full w-full"
              style={{ 
                opacity: currentHeroSlide === index ? 0.7 : 0,
                transition: 'opacity 1s ease-in-out',
                position: 'absolute',
                top: 0,
                left: 0
              }}
            >
              <img
                src={image}
                alt={`Custom deck and outdoor living space by Busy Beaver Construction - Calgary's premier deck builder - Slide ${index + 1}`}
                className="object-cover h-full w-full"
                fetchPriority="high"
            />
          </div>
          ))}
        </div>
        
        <div className="container relative z-10 py-14 md:py-32">
          <div className="max-w-2xl mx-auto text-center p-10 bg-black/50 lg:max-w-[47%]">
            <div className="absolute lg:top-[128px] lg:right-[313px]  md:top-[128px] md:right-[63px] top-[56px] right-[16px] overflow-hidden w-[150px] h-[150px]">
              <div className="absolute top-[30px] right-[-35px] bg-[#f71134] text-white py-2 px-10 font-bold uppercase text-xs transform rotate-45 shadow-md font-accent">
                FREE ESTIMATE
              </div>
            </div>
            <h1 className="text-3xl lg:text-4xl  text-header-green mb-4 uppercase font-text">
              Calgary's oldest, longest running and most respected decks, fences and living spaces company
            </h1>
            <p className="text-base md:text-lg text-white mb-6 font-text">
              For 25 years, Busy Beaver has been building quality Custom Decks, Fences and 
              Living Spaces in Calgary. Our team of highly qualified professionals will help 
              create the outdoor space of your dreams.
            </p>

            <div className="mb-4">
              <p className="text-xl font-bold font-text" style={{ color: '#f71134', opacity: 1, textShadow: '0 0 1px rgba(0,0,0,0.3)' }}>WE DO<span className="underline font-bold italic font-text">DAM</span>  GOOD WORK</p>
            </div>
            <div className="flex justify-center">
              <Link 
                href="/estimate" 
                className="bg-white text-black px-6 py-2 uppercase text-sm rounded hover:bg-beaver-green hover:brightness-110 transition-all duration-300 inline-block font-accent"
              >
                CALCULATE YOUR PROJECT
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Financing Section */}
      <section className="bg-white text-black py-8 md:py-10 border-b-2 border-gray-900">
        <div className="container">
          <div className="flex flex-col lg:flex-row items-center justify-between lg:gap-1">
            <div className="w-full lg:w-auto flex justify-center lg:justify-end">
              <img
                src="/assets/images/2020/timbertech.png"
                  alt="TimberTech Platinum Pro Builder - Busy Beaver Construction Calgary"
                width={240}
                className="h-auto  object-contain"
                />
              </div>

            <div className="w-full lg:w-auto text-center px-0 mx-0">
              <h3 className="text-4xl md:text-3xl lg:text-[44px] font-bold text-gray-800 lg:whitespace-nowrap py-8 font-secondary">
                Finance your new project <br className="hidden md:block" />
                <span className="lg:block lg:mt-3">for as low as $99 a month</span>
              </h3>
            </div>
            
            <div className="w-full lg:w-auto flex flex-col items-center">
              <img
                src="/assets/images/2020/finance-it.png"
                alt="Financeit - Deck Financing Options from Busy Beaver Construction Calgary"
                width={260}
                className="h-auto object-contain mb-4"
              />
              <a
                href="https://www.financeit.ca/en/direct/payment-plan/YT0zMDg2NzMmbD0mcD1wWFE5Y0s0SklWd21tbjhjbTRheUlnJnM9MCZ2PTE=/apply?slug=mRNk6A"
                className="bg-[#3c4c4c] text-white px-8 py-3 font-semibold uppercase rounded hover:brightness-110 transition-all inline-block text-center font-accent"
                target="_blank"
                rel="noreferrer"
              >
                GET STARTED
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-10 md:py-16 bg-white">
        <div className="container">
          <h2 className="lg:text-6xl text-5xl md:text-3xl font-bold mb-8 text-center text-text-dark">
            <span className="font-primary">Why Busy Beaver Construction?</span>
          </h2>
          
          <p className="text-center mx-auto mb-6 lg:text-lg text-base font-text text-black leading-relaxed">
            As a leader in the industry and the longest operating Deck and Fence Company in Calgary, 
            we believe in doing business with honesty, integrity, and professionalism. Our reputation 
            is one of the factors that set us apart as the best deck building contractor in Calgary. 
            We are a team of highly qualified professionals with experience in design and installation 
            of decks, fences, pergolas and outdoor living spaces.
          </p>

          <p className="text-center mx-auto mb-12 lg:text-lg text-base text-black leading-relaxed font-text">
            We place high value on communication with our clients and understanding their needs, as it is the key to creating a functional and beautiful design for our clients to enjoy for years.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 pb-10">
            <Feature 
              title="SERVICE"
              faIcon="fas fa-people-carry"
              iconSize="text-7xl"
              titleClass="text-center mx-auto lg:text-3xl text-xl font-secondary"
              descriptionClass="text-center mx-6 lg:text-lg text-base font-text"
              description="Customer service and communication with our clients throughout the entire building process is a top priority for us. The team at Busy Beaver is committed to making your experience with us enjoyable, and will work to exceed your expectations."
            />
            
            <Feature 
              title="25 YEARS IN BUSINESS"
              faIcon="fas fa-business-time"
              iconSize="text-7xl"
              titleClass="text-center mx-auto lg:text-3xl text-xl font-secondary"
              descriptionClass="text-center mx-auto lg:text-lg text-base font-text"
              description="All of our Busy Beaver team members are highly experienced and take pride in the service they offer. We have provided a professional experience for 25 years helping homeowners build the backyard space of their dreams."
            />
            
            <Feature 
              title="QUALITY"
              faIcon="fas fa-drafting-compass"
              iconSize="text-7xl"
              titleClass="text-center mx-auto lg:text-3xl text-xl font-secondary"
              descriptionClass="text-center mx-auto lg:text-lg text-base font-text"
              description="Quality is Priceless. Hiring the wrong contractor, especially the one who is the cheapest, is an expensive mistake. We take pride in our quality of work and our ability to build your project in a timely manner. The contractors that save you money are the ones who do quality work using top quality materials."
            />
          </div>
          
          <div className="flex justify-center">
            <div className="flex items-center space-x-2 border-t border-border-light pt-6">
              <img 
                src="/assets/images/2021/02/bbb.png"
                alt="Bonded, Licensed and Insured"
                width={160}
                height={50}
              />

            </div>
            
          </div>
        </div>
        <p className="text-sm lg:text-base pt-2 font-bold text-center uppercase text-text-dark font-secondary">BONDED, LICENSED AND INSURED</p>
      </section>

      {/* Call To Action */}
      <section className="py-12 lg:py-36 relative">
        <div className="absolute inset-0">
          <img 
            src="/assets/images/Decks/Composite Decks/Timbertech-Silver-Maple.jpg"
            alt="Custom timber deck"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container text-center">
          <h2 className="text-5xl lg:text-6xl mb-6 text-white text-shadow font-primary">
            Building the deck of your Dreams
          </h2>
          <Link 
            href="/appointment" 
            className="bg-beaver-green text-black px-10 py-4 uppercase text-sm lg:text-lg rounded hover:brightness-110 transition-all duration-300 inline-block font-accent"
          >
            CONTACT US
          </Link>
        </div>
      </section>

      {/* TimberTech Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-6xl mb-12 text-center text-text-dark font-secondary">
                Busy Beaver Construction is<br />
                a TimberTech Platinum Builder
              </h2>
              
          <div className="flex flex-col md:flex-row items-center justify-center ">
            <div className="mb-10 md:mb-0">
              <img
                src="/assets/images/2020/Busy-Beaver-Platinum-2021.png"
                alt="Busy Beaver Construction - TimberTech Platinum Builder Award - Calgary's Top Deck Builder"
                width={550}
                height={350}
                className="max-w-full h-auto rounded-full"
              />
            </div>
            
            <div className="md:max-w-md lg:max-w-xl">
              <p className="text-base lg:text-lg text-text-gray mb-6 font-text">
                TimberTech Platinum Pro contractors are the leading TimberTech installers in their market.
              </p>
              
              <p className="text-base lg:text-lg text-text-gray font-text">
                Contractors that exceed expectations, provide quality craftsmanship and 
                demonstrate the ability and expertise to build outdoor projects using TimberTech/Azek.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div>
              <h2 className="text-5xl md:text-6xl  mb-4 font-primary text-text-dark">
            Our Process
          </h2>
          
              <div className="mb-12">
                <h3 className="text-2xl  mb-3 font-secondary">Consultation</h3>
                <p className="text-base md:text-lg text-text-gray leading-relaxed mb-6 font-text">
                  An estimator will meet with you directly onsite to work closely with you and go over your vision for the project. 
                  With our years of experience, we will provide you with ideas, knowledge of various products and materials, and a 
                  design to create your new backyard space. After your onsite consultation you should expect your free quotation 
                  within a couple of days.
                </p>
              </div>
              
              <div className="mb-12">
                <h3 className="text-2xl  mb-3 font-secondary">Design</h3>
                <p className="text-base md:text-lg text-text-gray leading-relaxed mb-6 font-text">
                  After approval of your project, we move onto the drawing board. Our team works closely with you to make sure the 
                  design of the project compliments your needs, functionality, and stays within your budget. Color selection, 
                  railing type, and various design aspects are discussed in detail.
                </p>
              </div>
              
              <div className="mb-12">
                <h3 className="text-2xl  mb-3 font-secondary">Construction</h3>
                <p className="text-base md:text-lg text-text-gray leading-relaxed mb-6 font-text">
                  It's now time to make your backyard come to life. We handle everything from demolition to clean up. Our building 
                  crews are highly experienced, professional, and knowledgeable in the industry. Our team is onsite until the 
                  project is completed, and you are satisfied with the craftsmanship of the finished product.
                </p>
              </div>
              
              <div>
                <p className="text-base font-medium text-text-dark mb-4 font-secondary">Contact Busy Beaver Construction:</p>
                <Link 
                  href="/appointment" 
                  className="bg-beaver-green text-black px-6 py-3 uppercase text-base rounded hover:brightness-110 transition-all duration-300 inline-block font-accent"
                >
                  REQUEST A FREE ESTIMATE
                </Link>
              </div>
            </div>
            
            <div className="space-y-6 lg:pt-10">
              <div className=" overflow-hidden h-[320px] md:h-[415px]">
                <img 
                  src="/assets/images/Privacy Walls/Cedar-Horiztonal-slat-privacy-wall-with-Cedar-Arbor-top.jpg"
                  alt="Custom cedar horizontal slat privacy wall with cedar arbor top by Busy Beaver Construction Calgary"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className=" overflow-hidden h-[320px] md:h-[415px]">
                <img 
                  src="/assets/images/Decks/Composite Decks/Tigerwood-and-mocha-2.jpg"
                  alt="TimberTech Tigerwood and Mocha custom deck installation by Busy Beaver Construction Calgary"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calgary Projects Section */}
      <section className="py-10 md:py-16 bg-white">
        <div className="container mb-8">
          <h2 className="text-5xl md:text-6xl text-center font-primary text-text-dark">
            Calgary Projects
          </h2>
        </div>

        {/* Full-width image container with slideshow */}
        <div className="w-full overflow-hidden relative border-t-4 border-b-4 border-beaver-green">
          <div className="relative h-[400px] md:h-[600px] w-full">
            {projectImages.map((image, index) => (
              <div 
                key={index}
                className="absolute inset-0 transition-opacity duration-500 cursor-pointer"
                style={{ opacity: currentProjectSlide === index ? 1 : 0 }}
                onClick={openLightbox}
              >
                <img
                  src={image}
                  alt={`Custom Deck Project ${index + 1}`}
                className="object-cover w-full h-full"
              />
            </div>
            ))}
            
            {/* Navigation buttons */}
            <button 
              onClick={goToPrevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-beaver-green text-white p-3 rounded-full transition-all duration-300 focus:outline-none z-10"
              aria-label="Previous slide"
            >
              <i className="fas fa-chevron-left text-2xl"></i>
            </button>
            
            <button 
              onClick={goToNextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-beaver-green text-white p-3 rounded-full transition-all duration-300 focus:outline-none z-10"
              aria-label="Next slide"
            >
              <i className="fas fa-chevron-right text-2xl"></i>
            </button>
          </div>
        </div>
      </section>

      {/* Associations and Suppliers Section - now using the component */}
      <AssociationsAndSuppliers />

      {/* BirdEye Reviews Widget */}
      <section className="py-12 bg-white">
        <div className="container">
          <h2 className="text-5xl md:text-6xl mb-10 text-center font-primary text-text-dark">
            Customer Reviews
          </h2>
          <div className="flex justify-center">
            <div id="bf-revz-widget-9876543219915183" className="w-full max-w-3xl mx-auto">
              {/* BirdEye widget will be injected here by the script */}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="relative py-16 md:py-24">
        {/* Full-width background */}
        <div className="absolute inset-0 z-0 bg-[#f5f5f5]">
          <img 
            src="/assets/images/Decks/Wood Decks/Large-outdoor-seating-area-with-Custom-Cedar-privacy-wall.jpg"
            alt="Outdoor covered living space with privacy wall"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        <div className="container relative z-10 lg:mt-12">
          <h2 className="text-5xl md:text-6xl mb-12 text-center font-primary text-white text-shadow">
            Blog Posts
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10 max-w-7xl mx-auto">
            {blogPosts.map((post, i) => (
              <BlogPost 
                key={i}
                title={post.title}
                image={post.image}
                index={i + 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 bg-[#222222] text-white">
        <form className="space-y-3" onSubmit={handleContactSubmit}>
        <div className="container">
            <h2 className="text-5xl md:text-6xl mb-8 text-center font-primary text-white">
            Contact Us
          </h2>
          
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <div>
                <div className="py-2">
                  <input 
                    type="text" 
                    placeholder="First Name"
                    name="firstName"
                    value={contactForm.firstName}
                    onChange={handleContactChange}
                    required
                    className="w-full px-3 py-2 bg-[#222222] border border-white/40 text-white text-sm font-text"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder="Email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleContactChange}
                    required
                    className="w-full px-3 py-2 bg-[#222222] border border-white/40 text-white text-sm font-text"
                  />
                </div>
              </div>

              <div>
                <div className="py-2">
                  <input
                    type="text"
                    placeholder="Last Name"
                    name="lastName"
                    value={contactForm.lastName}
                    onChange={handleContactChange}
                    required
                    className="w-full px-3 py-2 bg-[#222222] border border-white/40 text-white text-sm font-text"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    name="phone"
                    value={contactForm.phone}
                    onChange={handleContactChange}
                    required
                    className="w-full px-3 py-2 bg-[#222222] border border-white/40 text-white text-sm font-text"
                  />
                </div>
              </div>
            </div>
            <div className="py-2">
                  <textarea 
                    placeholder="Message" 
                    rows={4}
                    name="message"
                    value={contactForm.message}
                    onChange={handleContactChange}
                    required
                    className="w-full px-3 py-2 bg-[#222222] border border-white/40 text-white text-sm font-text"
                  ></textarea>
                </div>
          
            <div className="relative pt-2">
              <div className="absolute left-0">
                {contactSubmitting ? (
                  <p className="text-beaver-green">Sending your message...</p>
                ) : contactSubmitted ? (
                  <p className="text-beaver-green">Message sent successfully!</p>
                ) : contactError ? (
                  <p className="text-beaver-green">{contactError}</p>
                ) : null}
              </div>
              <div className="text-right">
                <button 
                  type="submit" 
                  disabled={contactSubmitting}
                  className="bg-beaver-green hover:brightness-110 transition-all duration-300 text-black px-8 py-2 text-lg font-medium uppercase rounded font-accent disabled:opacity-50"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </form>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div 
          className={`fixed inset-0 bg-black z-50 flex items-center justify-center transition-opacity duration-300 ${
            lightboxAnimation === 'entering' ? 'opacity-0' : 
            lightboxAnimation === 'exiting' ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div 
            className="absolute inset-0"
            onClick={closeLightbox}
          />
          
          <div className="relative max-w-7xl w-full h-screen max-h-screen flex items-center justify-center p-4">
            {/* Close button */}
            <button 
              onClick={closeLightbox}
              className={`absolute top-4 right-4 z-10 bg-black/50 hover:bg-beaver-green text-white p-3 rounded-full transition-all duration-300 focus:outline-none ${
                lightboxAnimation === 'entering' ? 'opacity-0 translate-y-[-20px]' : 
                lightboxAnimation === 'exiting' ? 'opacity-0 translate-y-[-20px]' : 'opacity-100 translate-y-0'
              }`}
              aria-label="Close lightbox"
            >
              <i className="fas fa-times text-2xl"></i>
            </button>
            
            {/* Image container */}
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src={projectImages[lightboxSlide]}
                alt={`Custom Deck Project ${lightboxSlide + 1}`}
                className={`max-w-full max-h-full object-contain transition-all duration-300 ${
                  lightboxAnimation === 'entering' ? 'opacity-0 scale-90' : 
                  lightboxAnimation === 'exiting' ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
                }`}
              />
              
              {/* Navigation buttons */}
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  goToPrevLightboxSlide()
                }}
                className={`absolute left-[0px] md:left-[60px] lg:left-[-180px] top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-beaver-green text-white p-3 rounded-full transition-all duration-300 focus:outline-none ${
                  lightboxAnimation === 'entering' ? 'opacity-0 translate-x-[-20px]' : 
                  lightboxAnimation === 'exiting' ? 'opacity-0 translate-x-[-20px]' : 'opacity-100 translate-x-0'
                }`}
                aria-label="Previous slide"
              >
                <i className="fas fa-chevron-left text-2xl"></i>
              </button>
              
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  goToNextLightboxSlide()
                }}
                className={`absolute right-[0px] md:right-[60px] lg:right-[-180px] top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-beaver-green text-white p-3 rounded-full transition-all duration-300 focus:outline-none ${
                  lightboxAnimation === 'entering' ? 'opacity-0 translate-x-[20px]' : 
                  lightboxAnimation === 'exiting' ? 'opacity-0 translate-x-[20px]' : 'opacity-100 translate-x-0'
                }`}
                aria-label="Next slide"
              >
                <i className="fas fa-chevron-right text-2xl"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}