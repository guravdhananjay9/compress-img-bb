import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Custom Deck Builder Calgary | Composite & Wood Decks | Busy Beaver",
  description: "Calgary's premier deck builder specializing in TimberTech composite, Cedar, and waterproof vinyl decks. Platinum TimberTech Builder with 25+ years of experience.",
  keywords: [
    "custom decks Calgary", 
    "deck builder Calgary", 
    "TimberTech Calgary", 
    "composite decks", 
    "cedar decks", 
    "vinyl decking", 
    "deck installation"
  ],
  alternates: {
    canonical: "https://busybeaverconstruction.com/services/decks/",
  },
  openGraph: {
    title: "Custom Deck Builder Calgary | Busy Beaver Construction",
    description: "Specializing in TimberTech composite, Cedar, and waterproof vinyl decks. See our Calgary deck portfolio.",
    type: "website",
    url: "https://busybeaverconstruction.com/services/decks/",
    images: [
      {
        url: "/assets/images/Decks/Composite Decks/Timbertech-Driftwood.jpg",
        width: 1200,
        height: 630,
        alt: "Custom Composite Deck Construction Calgary",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Custom Deck Builder Calgary | Busy Beaver Construction",
    description: "Specializing in TimberTech composite, Cedar, and waterproof vinyl decks.",
    images: ["/assets/images/Decks/Composite Decks/Timbertech-Driftwood.jpg"],
  },
}

export default function DecksLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}