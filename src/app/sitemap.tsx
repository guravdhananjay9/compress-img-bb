import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://busybeaverconstruction.com'

  return [
    // --- CORE PAGES ---
    { url: `${baseUrl}`, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/estimate`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/appointment`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), priority: 0.8 },
    
    // --- SERVICE PAGES ---
    { url: `${baseUrl}/services`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/services/decks`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/services/pergolas-and-privacy-walls`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/services/living-spaces`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/services/railings`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/services/fences`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/services/landscaping`, lastModified: new Date(), priority: 0.8 },

    // --- BLOG POSTS ---
    { url: `${baseUrl}/blog/adding-a-deck-calgary`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/blog/3-additions-transform-yard`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/blog/how-to-upgrade-patio-calgary`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/blog/deck-permits-calgary-guide`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/blog/deck-building-cost-calgary-guide`, lastModified: new Date(), priority: 0.7 },
  ]
}