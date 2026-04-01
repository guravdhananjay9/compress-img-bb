import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Adding a Deck to Your Calgary Home | Busy Beaver Construction",
  description: "Learn about deck building options for Calgary homes including TimberTech composite, pressure-treated lumber, and cedar.",
  keywords: ["deck building Calgary", "custom decks Calgary", "TimberTech", "deck cost"],
  openGraph: {
    title: "Adding a Deck to Your Calgary Home | Busy Beaver",
    description: "Discover the best deck materials for Calgary's climate.",
    type: "article",
    url: "https://busybeaverconstruction.com/blog/adding-a-deck-calgary",
    images: ["/assets/images/Decks/Wood Decks/Multi-level-Cedar-wood-deck.jpg"],
  }
}

export default function PostLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}