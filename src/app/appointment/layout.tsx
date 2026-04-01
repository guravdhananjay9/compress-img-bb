import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Book a Consultation | Busy Beaver Construction | Calgary Deck Builder",
  description: "Schedule a free on-site consultation with Busy Beaver Construction for your custom deck, fence, or outdoor living space project in Calgary. No obligation consultations.",
  keywords: [
    "book deck consultation", 
    "Calgary deck builder", 
    "deck estimate", 
    "fence consultation Calgary", 
    "outdoor living space consultation", 
    "free deck quote"
  ],
  alternates: {
    canonical: "https://busybeaverconstruction.com/appointment",
  },
  openGraph: {
    title: "Book a Consultation | Busy Beaver Construction",
    description: "Request a free, no-obligation consultation with Calgary's premier deck and fence builder. Get professional advice for your outdoor living space project.",
    type: "website",
    url: "https://busybeaverconstruction.com/appointment",
    images: [
      {
        url: "/assets/images/Decks/Composite Decks/timbertech-composite-stock.jpg",
        width: 1200,
        height: 630,
        alt: "Busy Beaver Construction Calgary",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Book a Consultation | Busy Beaver Construction",
    description: "Request a free, no-obligation consultation with Calgary's premier deck and fence builder.",
    images: ["/assets/images/Decks/Composite Decks/timbertech-composite-stock.jpg"],
  },
}

export default function AppointmentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}