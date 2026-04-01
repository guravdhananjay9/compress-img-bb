import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Outdoor Living Spaces Gallery | Busy Beaver Construction | Calgary",
  description: "Explore our outdoor living spaces gallery featuring custom outdoor kitchens, seating areas, fire features, and entertainment spaces designed for Calgary homes.",
  keywords: ["outdoor living spaces", "outdoor kitchens", "outdoor seating areas", "fire features", "entertainment spaces", "Calgary outdoor living", "backyard transformation"],
  alternates: {
    canonical: "https://busybeaverconstruction.com/services/living-spaces/",
  },
  openGraph: {
    title: "Outdoor Living Spaces Gallery | Busy Beaver Construction",
    description: "Browse our portfolio of custom outdoor living spaces designed to transform Calgary backyards.",
    type: "website",
    url: "https://busybeaverconstruction.com/services/living-spaces/",
    images: ["/assets/images/Other/Living Spaces/Custom-cabinets-in-Cedar-to-accommodate-homeowners-BBQ-.jpg"],
  }
}

export default function LivingSpacesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}