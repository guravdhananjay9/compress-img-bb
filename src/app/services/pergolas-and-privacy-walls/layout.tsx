import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Calgary Pergola Builders & Privacy Walls | Busy Beaver",
  description: "Upgrade your yard with beautiful pergolas and custom privacy walls. We are trusted Calgary pergola builders with 25+ years of experience.",
  keywords: [
    "pergola gallery", 
    "privacy wall photos", 
    "cedar pergolas Calgary", 
    "shade structures", 
    "horizontal slat privacy walls", 
    "outdoor living spaces", 
    "backyard privacy"
  ],
  alternates: {
    canonical: "https://busybeaverconstruction.com/services/pergolas-and-privacy-walls",
  },
  openGraph: {
    title: "Calgary Pergola Builders & Privacy Walls | Busy Beaver",
    description: "Upgrade your yard with beautiful pergolas and custom privacy walls. We are trusted Calgary pergola builders with 25+ years of experience.",
    type: "website",
    url: "https://busybeaverconstruction.com/services/pergolas-and-privacy-walls",
    images: [
      {
        url: "/assets/images/Pergola/Modern-Cedar-Pergoal-with-2x8-cross-beams-and-1x4-Cedar-rafters.jpg",
        width: 1200,
        height: 630,
        alt: "Calgary Cedar Pergola",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Calgary Pergola Builders & Privacy Walls | Busy Beaver",
    description: "Upgrade your yard with beautiful pergolas and custom privacy walls.",
    images: ["/assets/images/Pergola/Modern-Cedar-Pergoal-with-2x8-cross-beams-and-1x4-Cedar-rafters.jpg"],
  },
}

export default function PergolasAndPrivacyWallsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}