import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Calgary Fence Company & Contractors | Busy Beaver Construction",
  description: "Calgary's longest-running custom fence builder. We build Fortress Style fences in premium Western Red Cedar and Pressure Treated wood to withstand Calgary weather.",
  keywords: [
    "fence company Calgary", 
    "fence contractors", 
    "custom fences Calgary", 
    "cedar fences", 
    "pressure treated fences", 
    "fence building", 
    "Fortress style fence"
  ],
  alternates: {
    canonical: "https://busybeaverconstruction.com/services/fences/",
  },
  openGraph: {
    title: "Calgary Fence Company & Contractors | Busy Beaver Construction",
    description: "Custom Fortress Style fences in Western Red Cedar and Pressure Treated wood. Built to last in Calgary.",
    type: "website",
    url: "https://busybeaverconstruction.com/services/fences/",
    images: [
      {
        url: "/assets/images/Fence/Cedar-Custom-fence-1x6-pickets-with-1x2-Horizontal-Custom-Lattice-top.jpg",
        width: 1200,
        height: 630,
        alt: "Custom Cedar Fence Calgary",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Calgary Fence Company & Contractors | Busy Beaver Construction",
    description: "Custom Fortress Style fences in Western Red Cedar and Pressure Treated wood.",
    images: ["/assets/images/Fence/Cedar-Custom-fence-1x6-pickets-with-1x2-Horizontal-Custom-Lattice-top.jpg"],
  },
}

export default function FencesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}