import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export default function BlogPost3() {
  const sidebarImages = [
    { src: "/assets/images/Decks/Composite Decks/Timbertech-composite-deck-with-Suncoast-louvered-roof-and-screens.jpg", alt: "Composite Deck with Louvered Roof" },
    { src: "/assets/images/Decks/Composite Decks/Outdoor-hot-tub-area-with-covered-lounging-space.jpg", alt: "Outdoor Hot Tub Area with Lounging Space" },
    { src: "/assets/images/Pergola/Modern-Pergola-design-for-outdoor-seating-area.jpg", alt: "Modern Pergola Design for Outdoor Seating" },
    { src: "/assets/images/Pergola/Custom-Cedar-Pergola-for-outdoor-Hot-Tub-area.jpg", alt: "Cedar Pergola for Hot Tub Area" },
    { src: "/assets/images/Decks/Wood Decks/Simple-ground-level-garden-deck.jpg", alt: "Simple Ground Level Garden Deck" },
    { src: "/assets/images/Decks/Composite Decks/Timbertech-deck-with-PT-wood-skirting-for-underdeck-storage.jpg", alt: "Deck with Underdeck Storage" },
    { src: "/assets/images/Privacy Walls/Custom-Cedar-Privacy-wall-with-Stained-Glass-inserts.jpg", alt: "Cedar Privacy Wall with Stained Glass" },
    { src: "/assets/images/Pergola/Cedar-Gazebo-with-shingled-roof.jpg", alt: "Cedar Gazebo with Shingled Roof" },
    { src: "/assets/images/Other/Living Spaces/Custom-Outdoor-Kitchen-in-Cedar.jpg", alt: "Custom Outdoor Kitchen in Cedar" },
    { src: "/assets/images/Other/Living Spaces/Outdoor-open-air-Gazebo-with-LED-lighting-for-evening-entertainment.jpg", alt: "Outdoor Gazebo with LED Lighting" },
    { src: "/assets/images/Decks/Composite Decks/Timbertech-Terrain-multi-level-deck-in-Brown-Oak-trim-and-Silver-Maple-surface.-LED-strip-lighting-on-stairs.jpg", alt: "Multi-level Deck with LED Lighting" },
    { src: "/assets/images/Other/Living Spaces/Multi-function-Outdoor-Living-space-with-BBQ-deck-and-lower-seating-and-dining-area.jpg", alt: "Multi-function Outdoor Living Space" }
  ];

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      <section className="relative h-[400px] flex items-center justify-center">
        <img 
          src="/assets/images/Other/Living Spaces/Outdoor-covered-Living-Space-on-Mahogany-lake.jpeg"
          alt="Outdoor living space with patio"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="relative z-10 mt-64 text-center px-4">
          <div className="inline-block bg-busy-green rounded py-3 mx-4 px-4 lg:px-8 shadow-lg">
            <p className="text-white text-base font-medium rounded uppercase tracking-wider">Create Your Perfect Outdoor Living Space</p>
          </div>
        </div>
      </section>
      
      <section className="py-12 md:py-16 bg-white font-text">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center mb-8 md:mb-14 text-center">
            <h1 className="text-5xl lg:text-6xl font-primary text-text-dark">How to Upgrade Your Patio This Summer</h1>
            <p className="text-sm text-beaver-green font-medium mt-4 font-accent italic">
              Published: June 5, 2023
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="md:col-span-2 space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                As summer approaches in Calgary, homeowners are eager to maximize their outdoor living spaces. A well-designed patio creates the perfect setting for summer barbecues, family gatherings, or peaceful mornings with coffee. If your current patio feels uninspired or dated, several strategic upgrades can transform it into a stunning outdoor oasis without necessarily requiring a complete rebuild.
              </p>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">1. Upgrade Your Patio Surface</h2>
              <p>
                The foundation of any great patio starts with the surface. If your existing concrete slab is cracked, uneven, or simply uninspiring, consider these upgrade options:
              </p>
              
              <h3 className="text-xl font-bold text-text-dark mt-8 mb-2">Overlay Solutions:</h3>
              <ul className="list-disc pl-8 space-y-4">
                <li><strong>Composite Deck Tiles:</strong> Quick-install interlocking tiles can be placed directly over existing concrete to create a warmer, more inviting surface that's gentler underfoot. TimberTech offers several options designed for direct application to hard surfaces.</li>
                <li><strong>Stone or Tile Overlay:</strong> Thin stone veneers or outdoor-rated porcelain tiles can be applied over existing concrete to create an entirely new look without demolition.</li>
                <li><strong>Staining or Painting:</strong> For budget-conscious homeowners, concrete staining or specialized outdoor paints can rejuvenate a tired patio slab with rich colors and patterns.</li>
              </ul>
              
              <h3 className="text-xl font-bold text-text-dark mt-8 mb-2">Replacement Surfaces:</h3>
              <p>
                If your existing patio surface is beyond repair or you're looking for a complete transformation, consider these replacement options:
              </p>
              <ul className="list-disc pl-8 space-y-4">
                <li><strong>Stamped Concrete:</strong> This technique creates patterns and textures that mimic natural stone, brick, or even wood at a fraction of the cost.</li>
                <li><strong>Natural Stone:</strong> Materials like flagstone, travertine, or slate offer timeless beauty and exceptional durability, perfect for Calgary's climate.</li>
                <li><strong>Paving Stones:</strong> Interlocking concrete pavers provide excellent durability with a wide range of colors and patterns, plus the ability to easily repair individual pieces if damaged.</li>
                <li><strong>Composite Decking:</strong> For a complete transformation, consider replacing your concrete patio with a raised composite deck, which provides superior comfort underfoot and modern aesthetics.</li>
              </ul>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">2. Create Shade and Weather Protection</h2>
              <p>
                Calgary's summer sunshine can be intense, and our weather is notoriously changeable. Adding overhead protection extends the usability of your patio throughout the day and into the shoulder seasons.
              </p>
              
              <h3 className="text-xl font-bold text-text-dark mt-8 mb-2">Shade and Shelter Options:</h3>
              <ul className="list-disc pl-8 space-y-4">
                <li><strong>Pergola:</strong> A pergola provides architectural interest and filtered shade. Add a retractable canopy or grow climbing vines for additional sun protection.</li>
                <li><strong>Retractable Awning:</strong> Modern awnings offer push-button operation and sensors that automatically retract during high winds. These provide on-demand protection without permanent overhead structures.</li>
                <li><strong>Sail Shades:</strong> For a contemporary look, triangular or rectangular shade sails can be installed in overlapping patterns to create dynamic shade areas.</li>
                <li><strong>Covered Patio Roof:</strong> For maximum weather protection, consider a permanent roof structure that ties into your home's architecture. Options range from traditional roof extensions to modern translucent polycarbonate panels that allow light through while blocking UV rays.</li>
              </ul>
              
              <p>
                When adding shade structures, consider how the sun travels across your yard throughout the day and how your needs might change seasonally. The ideal solution often combines fixed elements with adjustable features to adapt to changing conditions.
              </p>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">3. Define the Space with Vertical Elements</h2>
              <p>
                Vertical elements create a sense of enclosure that makes your patio feel like an outdoor room rather than just a slab of concrete. These additions also provide privacy, wind protection, and aesthetic appeal.
              </p>
              
              <h3 className="text-xl font-bold text-text-dark mt-8 mb-2">Vertical Enhancement Options:</h3>
              <ul className="list-disc pl-8 space-y-4">
                <li><strong>Privacy Screens:</strong> Horizontal cedar slat screens create a modern look while allowing airflow. These can be designed at various heights depending on your privacy needs.</li>
                <li><strong>Decorative Panels:</strong> Metal or composite decorative panels with cut-out patterns filter views while adding artistic interest to your space.</li>
                <li><strong>Glass Railings:</strong> For elevated patios, frameless glass panels provide unobstructed views while blocking wind and creating a sense of security.</li>
                <li><strong>Vertical Gardens:</strong> Living walls or trellises with climbing plants add greenery while creating privacy. Choose hardy vines like Virginia Creeper or Clematis that thrive in Calgary's climate.</li>
                <li><strong>Outdoor Curtains:</strong> Weather-resistant fabric panels can be added to pergolas or posts, providing adjustable privacy and sun protection with an elegant, resort-like feel.</li>
              </ul>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">4. Enhance with Thoughtful Lighting</h2>
              <p>
                A well-designed lighting plan extends your patio's usability into the evening hours while creating ambiance and highlighting architectural features. Calgary's northern latitude means we enjoy long summer evenings—proper lighting helps you make the most of them.
              </p>
              
              <h3 className="text-xl font-bold text-text-dark mt-8 mb-2">Lighting Strategies to Consider:</h3>
              <ul className="list-disc pl-8 space-y-4">
                <li><strong>Layered Approach:</strong> Combine ambient, task, and accent lighting for a well-balanced effect.</li>
                <li><strong>String Lights:</strong> Commercial-grade outdoor string lights create an instant festive atmosphere. Install them permanently by running cables between poles, pergola posts, or your home's structure.</li>
                <li><strong>Step and Path Lighting:</strong> Low-profile fixtures improve safety by illuminating level changes and pathways without creating glare.</li>
                <li><strong>Uplighting:</strong> Strategic ground-mounted fixtures can highlight trees, architectural features, or privacy screens, creating dramatic nighttime effects.</li>
                <li><strong>Integrated LED Lighting:</strong> Modern deck and patio components often include integrated lighting options, such as under-rail lights, stair riser lights, and post cap lights.</li>
                <li><strong>Smart Controls:</strong> App-controlled systems allow you to adjust brightness, color, and timing with your smartphone, creating different scenes for different occasions.</li>
              </ul>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">5. Add Heat Sources for Extended Seasons</h2>
              <p>
                Calgary's climate means that even summer evenings can bring a chill. Adding heat sources to your patio not only provides comfort on cool evenings but can extend your outdoor season by weeks on either end of summer.
              </p>
              
              <h3 className="text-xl font-bold text-text-dark mt-8 mb-2">Heating Options:</h3>
              <ul className="list-disc pl-8 space-y-4">
                <li><strong>Fire Pit or Fire Table:</strong> These create a natural gathering point while providing both warmth and ambiance. Options range from wood-burning to natural gas or propane, with designs from rustic to ultra-modern.</li>
                <li><strong>Overhead Infrared Heaters:</strong> Mounted to pergolas, walls, or ceiling structures, these electric or gas heaters directly warm people and objects below without wasting energy heating the air.</li>
                <li><strong>Chimineas or Outdoor Fireplaces:</strong> These provide a more contained fire experience with the benefit of directing heat toward seating areas while adding architectural interest to your patio.</li>
              </ul>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">6. Furnish for Comfort and Function</h2>
              <p>
                Even the most beautifully designed patio won't be used if it isn't comfortable. Investing in quality outdoor furniture that's appropriately scaled to your space is essential.
              </p>
              
              <h3 className="text-xl font-bold text-text-dark mt-8 mb-2">Furniture Considerations:</h3>
              <ul className="list-disc pl-8 space-y-4">
                <li><strong>Quality Materials:</strong> In Calgary's intense UV exposure and variable weather, invest in furniture built to last. Look for powder-coated aluminum, marine-grade polymer, teak, or high-quality resin wicker.</li>
                <li><strong>Comfort:</strong> Opt for deep seating with quality cushions specifically designed for outdoor use. Look for quick-drying foam and fabrics that resist fading and mildew.</li>
                <li><strong>Scale:</strong> Choose furniture appropriately sized for your space. Oversized furniture can overwhelm a small patio, while pieces that are too small can make a large patio feel sparse.</li>
                <li><strong>Function:</strong> Consider how you'll primarily use the space. Dining requires different furniture than lounging or entertaining.</li>
                <li><strong>Storage:</strong> In Calgary's climate, furniture covers or storage solutions for cushions are essential to extend the life of your investment.</li>
              </ul>
              
              <h2 className="text-2xl font-semibold text-text-dark mt-10 mb-4 font-secondary">Financing Your Patio Upgrade</h2>
              <p>
                At Busy Beaver Construction, we understand that creating your ideal outdoor space represents a significant investment. Through our partnership with Financeit, we offer flexible payment options that can make your patio transformation accessible with payments as low as $99 per month.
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
                <div key={i} className="overflow-hidden h-[320px] md:h-[395px] rounded shadow-sm group">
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