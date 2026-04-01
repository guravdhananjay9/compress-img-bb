import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Online Deck Cost Estimator | Busy Beaver Construction | Calgary",
  description: "Use our free online deck cost calculator to estimate the price of your custom deck, fence, or outdoor living space in Calgary. Get instant estimates and monthly payment options.",
  keywords: [
    "deck cost calculator", 
    "fence cost estimate", 
    "deck price estimator", 
    "Calgary deck pricing", 
    "composite deck cost", 
    "deck financing Calgary", 
    "monthly deck payment"
  ],
  alternates: {
    canonical: "https://busybeaverconstruction.com/estimate",
  },
  openGraph: {
    title: "Online Deck Cost Estimator | Busy Beaver Construction",
    description: "Calculate the cost of your dream deck with our free online estimator. Get instant price estimates for custom decks and fences in Calgary with financing options.",
    type: "website",
    url: "https://busybeaverconstruction.com/estimate",
    images: [
      {
        url: "/assets/images/Decks/Composite Decks/Tigerwood-and-mocha-2.jpg",
        width: 1200,
        height: 630,
        alt: "Busy Beaver Online Deck Estimator",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Online Deck Cost Estimator | Busy Beaver Construction",
    description: "Calculate the cost of your dream deck with our free online estimator.",
    images: ["/assets/images/Decks/Composite Decks/Tigerwood-and-mocha-2.jpg"],
  },
}

export default function EstimateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}