import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "How to Upgrade Your Patio This Summer | Busy Beaver Construction | Calgary",
  description: "Discover 6 ways to transform your Calgary patio this summer including surface upgrades, shade solutions, privacy features, lighting, heating options, and comfortable furnishings.",
  keywords: ["patio upgrade", "outdoor living Calgary", "patio design", "shade structures", "outdoor lighting", "patio furniture", "backyard transformation", "outdoor heating"],
  alternates: {
    canonical: "https://busybeaverconstruction.com/blog/how-to-upgrade-patio-calgary",
  },
  openGraph: {
    title: "How to Upgrade Your Patio This Summer | Busy Beaver Construction",
    description: "Transform your outdoor space with strategic upgrades including new surfaces, shade structures, privacy features, lighting, heating options, and quality furnishings.",
    type: "article",
    url: "https://busybeaverconstruction.com/blog/how-to-upgrade-patio-calgary",
    images: ["/assets/images/Other/Living Spaces/Outdoor-covered-Living-Space-on-Mahogany-lake.jpeg"],
  },
  twitter: {
    card: 'summary_large_image',
    images: ["/assets/images/Other/Living Spaces/Outdoor-covered-Living-Space-on-Mahogany-lake.jpeg"],
  }
}

export default function BlogPostLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}