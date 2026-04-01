import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "3 Additions to Transform Your Yard | Busy Beaver Construction | Calgary",
  description: "Learn how to transform your Calgary backyard with custom decks, privacy features, and shade structures. Get expert tips for creating beautiful, functional outdoor living spaces.",
  keywords: ["outdoor living spaces Calgary", "backyard transformation", "custom decks", "privacy walls", "pergolas", "shade structures", "backyard makeover"],
  alternates: {
    canonical: "https://busybeaverconstruction.com/blog/3-additions-transform-yard",
  },
  openGraph: {
    title: "3 Additions to Transform Your Yard | Busy Beaver Construction",
    description: "Discover three strategic additions to transform your Calgary backyard into a beautiful outdoor retreat.",
    type: "article",
    url: "https://busybeaverconstruction.com/blog/3-additions-transform-yard",
    images: ["/assets/images/Other/Living Spaces/Outdoor-seating-area.jpg"],
  },
  twitter: {
    card: 'summary_large_image',
    images: ["/assets/images/Other/Living Spaces/Outdoor-seating-area.jpg"],
  }
}

export default function BlogPostLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}