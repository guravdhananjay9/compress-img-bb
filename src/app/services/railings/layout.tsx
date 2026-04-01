import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Railing Gallery | Busy Beaver Construction | Calgary",
  description: "View our gallery of custom railings for Calgary decks featuring aluminum, glass, cable, and wood options. Get inspiration for safe, stylish deck railings.",
  keywords: [
    "deck railings Calgary", 
    "aluminum railings", 
    "glass railings", 
    "cable railings", 
    "wood railings", 
    "custom deck railings", 
    "modern railings", 
    "safety railings"
  ],
  alternates: {
    canonical: "https://busybeaverconstruction.com/services/railings/",
  },
  openGraph: {
    title: "Railing Gallery | Busy Beaver Construction",
    description: "Browse our portfolio of custom deck railings designed to enhance the safety and appearance of Calgary outdoor spaces with quality materials and craftsmanship.",
    type: "website",
    url: "https://busybeaverconstruction.com/services/railings/",
    images: [
      {
        url: "/assets/images/Railing/Aluminum-picket-railing-in-Black.jpg",
        width: 1200,
        height: 630,
        alt: "Calgary Aluminum Picket Railing",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Railing Gallery | Busy Beaver Construction",
    description: "Browse our portfolio of custom deck railings in Calgary.",
    images: ["/assets/images/Railing/Aluminum-picket-railing-in-Black.jpg"],
  },
}

export default function RailingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}