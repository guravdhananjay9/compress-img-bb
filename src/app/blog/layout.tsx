import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Blog | Busy Beaver Construction | Calgary Deck & Fence Builder",
  description: "Read our blog for tips and insights on deck building, backyard transformations, and patio upgrades in Calgary. Expert advice from Calgary's premier outdoor living specialists.",
  keywords: [
    "deck blog", 
    "Calgary outdoor living", 
    "backyard transformation", 
    "patio upgrades", 
    "deck building tips"
  ],
  alternates: {
    canonical: "https://busybeaverconstruction.com/blog",
  },
  openGraph: {
    title: "Blog | Busy Beaver Construction | Calgary",
    description: "Expert tips and insights for custom decks, backyard transformations, and outdoor living spaces in Calgary.",
    type: "website",
    url: "https://busybeaverconstruction.com/blog",
    images: [
      {
        url: "/assets/images/2020/04/MG_0061.jpg",
        width: 1200,
        height: 630,
        alt: "Busy Beaver Construction Blog",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Blog | Busy Beaver Construction | Calgary",
    description: "Expert tips and insights for custom decks, backyard transformations, and outdoor living spaces in Calgary.",
    images: ["/assets/images/2020/04/MG_0061.jpg"],
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}