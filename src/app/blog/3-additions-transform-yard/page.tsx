import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export default function BlogPost2() {
  const sidebarImages = [
    { src: "/assets/images/Decks/Composite Decks/Mulit-level-outdoor-seating-area-with-custom-BBQ-kitchen.jpg", alt: "Multi-level Outdoor Seating Area" },
    { src: "/assets/images/Privacy Walls/Cedar-Horiztonal-slat-privacy-wall-with-Cedar-Arbor-top.jpg", alt: "Cedar Horizontal Slat Privacy Wall with Arbor" },
    { src: "/assets/images/Pergola/Modern-Cedar-Pergola-with-Cedar-x2-Horizontal-slat-Privacy-screens.jpg", alt: "Modern Cedar Pergola with Privacy Screens" },
    { src: "/assets/images/Decks/Wood Decks/Custom-roof-covered-backyard-Cedar-deck-with-wrap-around-steps.jpg", alt: "Covered Backyard Cedar Deck" },
    { src: "/assets/images/Privacy Walls/Mixed-pattern-Cedar-Privacy-wall.jpg", alt: "Mixed Pattern Cedar Privacy Wall" },
    { src: "/assets/images/Pergola/Outdoor-living-room-area-with-custom-built-Cedar-Pergola.jpg", alt: "Outdoor Living Room with Cedar Pergola" },
    { src: "/assets/images/Decks/Composite Decks/Multi-level-deck-with-covered-BBQ-area-and-lower-level-seating.jpg", alt: "Multi-level Deck with BBQ Area" },
    { src: "/assets/images/Pergola/Cedar-Pergola-with-round-cut-2x8-rafters.jpg", alt: "Cedar Pergola with Round-Cut Rafters" }
  ];

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      <section className="relative h-[400px] flex items-center justify-center">
        <img 
          src="/assets/images/Other/Living Spaces/Outdoor-seating-area.jpg"
          alt="Beautiful transformed backyard with multi-level deck"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="relative z-10 mt-64 text-center px-4">
          <div className="inline-block bg-busy-green rounded py-3 mx-4 px-4 lg:px-8 shadow-lg">
            <p className="text-white text-base font-medium rounded uppercase tracking-wider">Transform Your Outdoor Living Space</p>
          </div>
        </div>
      </section>
      
      <section className="py-12 md:py-16 bg-white font-text">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center mb-8 md:mb-14 text-center">
            <h1 className="text-5xl lg:text-6xl font-primary text-text-dark">3 Additions to Transform Your Yard</h1>
            <p className="text-sm text-beaver-green font-medium mt-4 font-accent italic">
              Published: May 18, 2023
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="md:col-span-2 space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                Your backyard is a canvas of unlimited potential—an extension of your home waiting to be transformed into a personalized retreat. In Calgary's climate, making the most of your outdoor space during our precious warm months is especially important. Here are three strategic additions that can dramatically transform your yard into a functional, beautiful outdoor living area.
              </p>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">1. Custom Deck with Defined Zones</h2>
              
              <p>
                The foundation of any great outdoor space begins with a well-designed deck that serves as the platform for your outdoor lifestyle. Rather than viewing a deck as a simple flat surface, consider it as a multi-functional space with distinct zones that flow naturally into one another.
              </p>
              
              <h3 className="text-xl font-bold text-text-dark mt-8 mb-2">Design Elements to Consider:</h3>
              
              <ul className="list-disc pl-8 space-y-4">
                <li><strong>Multi-level design:</strong> Different elevations create natural divisions between spaces while adding visual interest. A slightly elevated dining area or a sunken conversation pit can define spaces without physical barriers.</li>
                <li><strong>Integrated seating:</strong> Built-in benches and seating walls maximize space efficiency while creating cozy nooks for conversation.</li>
                <li><strong>Cooking zone:</strong> Dedicate space for grilling and outdoor food preparation, potentially with countertop space and storage.</li>
                <li><strong>Dining area:</strong> Position your dining space with consideration for sun patterns throughout the day and proximity to the cooking zone.</li>
                <li><strong>Lounge space:</strong> Create a comfortable area for relaxation with appropriate furniture and shade options.</li>
              </ul>
              
              <p>
                When designing your deck, material choice significantly impacts both aesthetics and maintenance requirements. TimberTech composite decking, which we exclusively use at Busy Beaver Construction, offers exceptional durability and minimal maintenance—perfect for Calgary's climate extremes. With a wide range of colors and grain patterns, composite decking provides the warmth of wood without the upkeep.
              </p>
              
              <p>
                For those who prefer natural materials, cedar and pressure-treated lumber remain excellent options when properly maintained. Each brings its own character and charm to your outdoor space.
              </p>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">2. Privacy Features and Wind Barriers</h2>
              
              <p>
                In Calgary's often windy climate, creating shelter is essential for comfort in your outdoor space. Additionally, privacy features allow you to enjoy your backyard retreat without feeling exposed to neighbors or street traffic.
              </p>
              
              <h3 className="text-xl font-bold text-text-dark mt-8 mb-2">Effective Privacy and Wind Solutions:</h3>
              
              <ul className="list-disc pl-8 space-y-4">
                <li><strong>Custom privacy screens:</strong> Horizontal cedar slat walls have become increasingly popular in Calgary, offering modern aesthetics while allowing air movement. These can be installed at strategic heights and locations to block specific sightlines while maintaining an open feel.</li>
                <li><strong>Living privacy:</strong> Strategic landscaping with carefully placed trees and tall shrubs creates natural privacy that improves with age. Consider Columnar Aspens, Swedish Aspen, or various evergreens that thrive in Calgary's climate.</li>
                <li><strong>Pergolas with side panels:</strong> A pergola with retractable side curtains or fixed panels provides adaptable privacy and wind protection while creating an architectural focal point.</li>
                <li><strong>Glass or composite railings:</strong> For elevated decks, solid glass panels or composite railing inserts block wind while maintaining views and a modern aesthetic.</li>
                <li><strong>Decorative lattice:</strong> Traditional or contemporary lattice designs offer partial privacy while filtering light beautifully.</li>
              </ul>
              
              <p>
                The most effective privacy solutions are those that feel integrated with your overall design rather than added as an afterthought. At Busy Beaver Construction, we design privacy features that enhance rather than dominate your outdoor space, considering sightlines, sun patterns, and wind direction specific to your property.
              </p>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">3. Shelter and Shade Structures</h2>
              
              <p>
                Calgary's summer sunshine is glorious but can be intense. Creating options for shade extends the usability of your outdoor space throughout the day and into the evening. Additionally, some form of overhead shelter can extend your outdoor season well into fall.
              </p>
              
              <h3 className="text-xl font-bold text-text-dark mt-8 mb-2">Popular Shelter Options:</h3>
              
              <ul className="list-disc pl-8 space-y-4">
                <li><strong>Custom Pergolas:</strong> These architectural elements provide filtered light while creating a defined space below. Add a retractable canopy system or grow climbing plants for additional shade. Cedar pergolas offer natural beauty, while aluminum options provide maximum longevity with minimal maintenance.</li>
                <li><strong>Covered Deck Areas:</strong> A roof over a portion of your deck dramatically increases its functionality, providing protection from both sun and light rain. This can be tied into your home's roofline or designed as a standalone structure.</li>
                <li><strong>Adjustable Awnings:</strong> Retractable awnings offer flexibility, extending when shade is needed and retracting to allow full sun. Modern systems are durable and can be motorized for convenience.</li>
                <li><strong>Pavilions:</strong> For the ultimate outdoor room, a full pavilion with a solid roof creates a true three-season space. Add outdoor heaters and windbreaks, and you can extend your outdoor enjoyment well into fall.</li>
                <li><strong>Artistic Shade Sails:</strong> For a contemporary look, architectural shade sails provide UV protection while adding a dynamic visual element to your space.</li>
              </ul>
              
              <p>
                When designing shade structures, consider how the sun moves across your property throughout the day and seasonally. Strategic placement can provide shade when needed while allowing warming sunshine during cooler periods.
              </p>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">Bringing It All Together: Integrated Design</h2>
              
              <p>
                While each of these three elements—decks, privacy features, and shade structures—can individually enhance your outdoor space, their true transformative power comes when they're designed as an integrated system. A cohesive design considers how these elements interact with each other and with your existing home architecture.
              </p>
              
              <p>
                When planning your backyard transformation, consider these principles:
              </p>
              
              <ul className="list-disc pl-8 space-y-4">
                <li><strong>Flow and Transition:</strong> How will people move through the space? Create intuitive pathways between areas.</li>
                <li><strong>Scale and Proportion:</strong> Ensure additions are appropriately sized for your yard and home.</li>
                <li><strong>Architectural Harmony:</strong> Your additions should complement your home's existing style and materials.</li>
                <li><strong>Seasonal Adaptability:</strong> Design for Calgary's climate extremes with features that can be adjusted seasonally.</li>
                <li><strong>Lighting Integration:</strong> Thoughtful lighting extends usability into evening hours and enhances safety.</li>
              </ul>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">Financing Your Backyard Transformation</h2>
              
              <p>
                A comprehensive yard transformation represents a significant investment in your property and lifestyle. At Busy Beaver Construction, we understand that budget considerations are important, which is why we offer flexible financing options through our partnership with Financeit. With payments starting as low as $99 per month, you can create your dream outdoor space now and enjoy it for years to come.
              </p>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">Ready to Transform Your Calgary Yard?</h2>
              
              <p>
                With 25 years of experience designing and building outdoor living spaces in Calgary, Busy Beaver Construction has the expertise to help you create a backyard transformation that enhances your property and lifestyle. Our team handles the entire process from initial design consultation through final construction, ensuring a smooth process and exceptional results.
              </p>
              
              <p className="text-beaver-red font-bold text-xl mt-6 italic">
                Contact us today to schedule a free consultation and estimate for your backyard transformation project.
              </p>

              <div className="mt-10 pt-8 border-t border-gray-200">
                <h3 className="text-2xl font-bold mb-6 font-secondary text-text-dark">Ready to start your project?</h3>
                <div className="flex flex-wrap gap-4">
                  <Link href="/appointment" className="px-8 py-4 bg-beaver-green text-black font-bold rounded hover:brightness-110 transition-all shadow-md">
                    CONTACT US
                  </Link>
                  <Link href="/estimate" className="px-8 py-4 bg-black text-white font-bold rounded hover:bg-gray-800 transition-all shadow-md">
                    CALCULATE YOUR PROJECT
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              {sidebarImages.map((image, i) => (
                <div key={i} className="overflow-hidden h-[320px] md:h-[410px] rounded shadow-sm group">
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    loading="lazy" 
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}