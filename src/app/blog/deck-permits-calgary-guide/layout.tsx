import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Do I Need a Permit to Build a Deck in Calgary? | Busy Beaver Construction",
  description: "Learn everything you need to know about deck building permits in Calgary, including the 600mm height rule, costs, required documents, and approval timelines.",
  keywords: ["Calgary deck permit", "deck building rules Calgary", "600mm deck rule Calgary", "deck permit cost", "build deck without permit", "Calgary building codes", "Busy Beaver Construction"],
  alternates: {
    canonical: "https://busybeaverconstruction.com/blog/deck-permits-calgary-guide",
  },
  openGraph: {
    title: "Do I Need a Permit to Build a Deck in Calgary? | Busy Beaver Construction",
    description: "Discover Calgary's specific rules for deck building permits, including height restrictions, development permits, and how to avoid costly fines.",
    type: "article",
    url: "https://busybeaverconstruction.com/blog/deck-permits-calgary-guide",
    images: ["/assets/images/Decks/Composite Decks/Timbertech-deck-with-PT-wood-skirting-for-underdeck-storage.jpg"],
  },
  twitter: {
    card: 'summary_large_image',
    images: ["/assets/images/Decks/Composite Decks/Timbertech-deck-with-PT-wood-skirting-for-underdeck-storage.jpg"],
  }
}

export default function BlogPostLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}