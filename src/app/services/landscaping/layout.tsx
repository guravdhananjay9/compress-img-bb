import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Landscaping Photo Gallery | Busy Beaver Construction | Calgary",
  description: "Explore our landscaping project gallery in Calgary featuring beautiful outdoor environments, garden beds, walkways, and plantings to enhance your home's exterior.",
  keywords: [
    "landscaping gallery", 
    "Calgary landscape design", 
    "outdoor environments", 
    "garden beds", 
    "walkways", 
    "plantings", 
    "property enhancement", 
    "landscape photos"
  ],
  alternates: {
    canonical: "https://busybeaverconstruction.com/services/landscaping/",
  },
  openGraph: {
    title: "Landscaping Photo Gallery | Busy Beaver Construction",
    description: "Browse our portfolio of landscaping projects in Calgary showcasing beautiful outdoor environments designed to complement your home.",
    type: "website",
    url: "https://busybeaverconstruction.com/services/landscaping/",
    images: [
      {
        url: "/assets/images/Landscaping/IMG_20250411_134926 (2).jpg",
        width: 1200,
        height: 630,
        alt: "Busy Beaver Landscaping Project Calgary",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Landscaping Photo Gallery | Busy Beaver Construction",
    description: "Browse our portfolio of landscaping projects in Calgary.",
    images: ["/assets/images/Landscaping/IMG_20250411_134926 (2).jpg"],
  },
}

export default function LandscapingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}