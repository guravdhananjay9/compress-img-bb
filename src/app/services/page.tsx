import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AssociationsAndSuppliers } from '@/components/AssociationsAndSuppliers';
import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Services | Busy Beaver Construction | Custom Decks & Fences Calgary",
  description: "Explore our services including custom decks, fences, pergolas, privacy walls, railings, and outdoor living spaces in Calgary. Quality craftsmanship since 1999.",
  keywords: ["deck builder Calgary", "fence contractor", "pergola installation", "privacy walls", "composite decks", "outdoor living spaces", "TimberTech deck builder"],
  alternates: {
    canonical: 'https://busybeaverconstruction.com/services',
  },
  openGraph: {
    title: "Services | Busy Beaver Construction | Calgary Deck Builder",
    description: "Specializing in custom decks, fences, pergolas, privacy walls, and complete outdoor living spaces for Calgary homeowners. Quality construction since 1999.",
    url: 'https://busybeaverconstruction.com/services',
    type: 'website',
    images: [
      {
        url: '/assets/images/Decks/Composite Decks/Timbertech-Driftwood.jpg',
        width: 1200,
        height: 630,
        alt: 'TimberTech composite deck installation by Busy Beaver Construction in Calgary',
      },
    ],
  },
}

function ServiceItem({ title, image, linkUrl }: { title: string; image: string; linkUrl: string }) {
  return (
    <div className="text-center">
      <Link href={linkUrl} className="group block">
        <div className="mb-3 overflow-hidden shadow-md group-hover:shadow-lg transition-all">
          <img 
            src={image}
            alt={`${title} services by Busy Beaver Construction - Calgary's premier deck and fence builder`}
            width={240}
            height={180}
            className="w-full h-[280px] object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <h3 className="text-3xl text-gray-800 font-primary">{title}</h3>
      </Link>
    </div>
  )
}

export default function Services() {
  return (
    <main>
      <Header />

      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center">
        <img 
          src="/assets/images/Decks/Composite Decks/Timbertech-Driftwood.jpg"
          alt="TimberTech composite deck installation by Busy Beaver Construction in Calgary"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />        
        <div className="relative z-10 mt-64 text-center">
          <div className="inline-block bg-busy-green rounded py-3 mx-4 px-4 lg:px-8">
            <p className="text-white text-base font-medium rounded">Designs To Fit Your Lifestyle</p>
          </div>
        </div>
      </section>

      {/* Services Content */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h1 className="text-center text-5xl lg:text-6xl font-primary mb-8 md:mb-14">Services</h1>
          
          <div className="mx-auto space-y-6 text-gray-500 leading-relaxed mb-12 font-text text-lg">
            <p className="text-center">
              At Busy Beaver Construction, we offer a wide range of services to create the ultimate backyard space.
            </p>
            
            <p>
              We specialize in custom decks to fit the needs of our clients, whether it be new, rebuilding an existing, a walkout deck, ground level deck or a front porch. In addition to quality custom decks and fences; we specialize in outdoor kitchens, pergolas and arbours, privacy walls, railings, and deck lighting.
            </p>
            
            <p>
              From years of experience in the industry, we have close contacts with landscapers, concrete and masonry installers and many other qualified exterior contractors. This allows us to provide our clients the full-service to complete their dream backyard.
            </p>
          </div>
          
          <div className="text-center mb-16 mx-auto">
            <p className="text-xl font-bold text-gray-500 font-secondary italic">
              With your imagination and the help of our team at Busy Beaver Construction, your outdoor living space can become a reality.
            </p>
          </div>
        </div>
          
        {/* Services Grid - Full Width */}
        <div className="max-w-full px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <ServiceItem 
              title="Decks"
              image="/assets/images/Decks/Composite Decks/Timbertech-Terrain-deck-in-Brown-Oak-trim-and-Sandy-Birch-surface.jpg"
              linkUrl="/services/decks"
            />
            <ServiceItem 
              title="Pergolas & Privacy Walls"
              image="/assets/images/Privacy Walls/Cedar-2x6-Horiztonal-slat-Privacy-wall.jpg"
              linkUrl="/services/pergolas-and-privacy-walls"
            />
            <ServiceItem 
              title="Living Spaces"
              image="/assets/images/Decks/Composite Decks/Azek-Vintage-Walnut.jpg"
              linkUrl="/services/living-spaces"
            />
            <ServiceItem 
              title="Railings"
              image="/assets/images/Railing/Aluminum-picket-railing-in-Black.jpg"
              linkUrl="/services/railings"
            />
            <ServiceItem 
              title="Fences"
              image="/assets/images/Fence/Cedar-Custom-fence-1x6-pickets-with-1x2-Horizontal-Custom-Lattice-top.jpg"
              linkUrl="/services/fences"
            />
            <ServiceItem 
              title="Landscaping"
              image="/assets/images/Landscaping/IMG_20250411_134924 (3).jpg"
              linkUrl="/services/landscaping"
            />
          </div>
        </div>
      </section>
      
      <AssociationsAndSuppliers />
      <Footer />
    </main>
  )
}