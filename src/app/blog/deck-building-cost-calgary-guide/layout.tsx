import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "How Much Does It Cost to Build a Deck in Calgary? | Busy Beaver Construction",
  description: "Discover the true cost of building a deck in Calgary in 2024. Compare prices for pressure-treated, cedar, and composite decks, plus real project examples.",
  keywords: ["Calgary deck cost", "deck builder", "price of composite deck Calgary", "pressure treated deck cost", "deck estimates Calgary", "cedar deck pricing"],
  alternates: {
    canonical: "https://busybeaverconstruction.com/blog/deck-building-cost-calgary-guide",
  },
  openGraph: {
    title: "How Much Does It Cost to Build a Deck in Calgary? | Busy Beaver Construction",
    description: "Compare material costs, labor rates, and real-world project examples to accurately budget your Calgary deck build.",
    type: "article",
    url: "https://busybeaverconstruction.com/blog/deck-building-cost-calgary-guide",
    images: ["/assets/images/Decks/Composite Decks/Timbertech-Terrain-multi-level-deck-in-Brown-Oak-trim-and-Silver-Maple-surface.-LED-strip-lighting-on-stairs.jpg"],
  },
  twitter: {
    card: 'summary_large_image',
    images: ["/assets/images/Decks/Composite Decks/Timbertech-Terrain-multi-level-deck-in-Brown-Oak-trim-and-Silver-Maple-surface.-LED-strip-lighting-on-stairs.jpg"],
  }
}

// Generate the JSON-LD Schema
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://busybeaverconstruction.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://busybeaverconstruction.com/blog"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "How Much Does It Cost to Build a Deck in Calgary?"
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How much does it cost to build a 12×16 deck in Calgary?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A 12×16 deck is 192 sq ft. At ~$30–$50 per sq ft (PT wood, simple design), expect $6,000–$10,000 total (materials + labour). If you add a railing and stairs, budget a few thousand more. Composite or cedar decks of this size could be $10,000–$15,000."
      }
    },
    {
      "@type": "Question",
      "name": "What is the cheapest way to build a deck in Calgary?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Keep it small and basic. A ground-level deck made of pressure-treated lumber (no railing and minimal stairs) is the cheapest option. Avoid extras like built-in benches or lighting."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take to build a deck in Calgary?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A small deck (100–200 sq ft) typically takes 2–4 days of crew time. Medium decks (300–400 sq ft) take ~1–2 weeks. Complex or multi-level decks may need 2–3 weeks."
      }
    },
    {
      "@type": "Question",
      "name": "How much does composite decking cost compared to wood in Calgary?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Composite boards cost roughly 2–3 times more than pressure-treated lumber. Material prices are about $30–$45/sqft for composite vs. $15–$25 for treated wood. In total, composite projects often end up around $60–$85 per sq ft."
      }
    }
  ]
};

export default function BlogPostLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {children}
    </>
  )
}