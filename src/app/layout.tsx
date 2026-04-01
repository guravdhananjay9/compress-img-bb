import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Busy Beaver Construction | Calgary's Premier Deck & Fence Builder",
  description: "Busy Beaver Construction is Calgary's longest operating deck and fence builder. Specializing in custom decks, fences, pergolas and outdoor living spaces since 1999.",
  keywords: ["Calgary deck builder", "custom deck contractor", "fence installation Calgary", "TimberTech decks", "outdoor living spaces", "pergolas", "privacy walls", "deck financing"],
  alternates: {
    canonical: 'https://busybeaverconstruction.com',
  },
  openGraph: {
    title: "Busy Beaver Construction | Calgary's Premier Deck & Fence Builder",
    description: "Calgary's leading custom deck and fence builder with 25+ years of experience. Quality craftsmanship, professional service, and beautiful outdoor living spaces.",
    url: 'https://busybeaverconstruction.com',
    siteName: 'Busy Beaver Construction',
    images: [
      {
        url: '/assets/images/Railing/Radiance-Rail.jpg',
        width: 1200,
        height: 630,
        alt: 'Busy Beaver Custom Deck Project',
      },
    ],
    locale: 'en_CA',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* FontAwesome for your feature icons to load properly */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}