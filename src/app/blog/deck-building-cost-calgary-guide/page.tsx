"use client";

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { useEffect } from 'react'

export default function BlogPost5() {
  // Handle client-side navigation
  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    window.history.pushState({}, '', href)
    window.dispatchEvent(new Event('popstate'))
  }

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <main className="bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img 
          src="/assets/images/Decks/Composite Decks/Timbertech-Terrain-multi-level-deck-in-Brown-Oak-trim-and-Silver-Maple-surface.-LED-strip-lighting-on-stairs.jpg"
          alt="Beautiful multi-level deck in Calgary"
          className="absolute inset-0 w-full h-full object-cover loading-eager"
          fetchPriority="high"
        />
        <div className="relative z-20 mt-32 text-center max-w-4xl mx-auto px-4">
          <div className="inline-block bg-beaver-green rounded py-2 px-6 mb-6">
            <p className="text-black text-sm font-bold tracking-wider uppercase">Cost Guide</p>
          </div>
          <h1 className="text-white text-5xl lg:text-7xl font-primary drop-shadow-lg mb-4 leading-tight">
            How Much Does It Cost to Build a Deck in Calgary?
          </h1>
          <p className="text-white/90 text-lg font-medium font-accent mt-4">
            A Complete Breakdown of Materials, Labor, and Real Project Examples
          </p>
        </div>
      </section>
      
      {/* Blog Content Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative">
            
            {/* Main Article Content */}
            <article className="lg:col-span-8 space-y-8 text-lg text-gray-700 leading-relaxed">
              <p className="text-xl text-gray-900 leading-relaxed font-bold">
                A typical deck in Calgary costs on the order of $30–$50 per square foot for basic pressure-treated wood construction, including materials and labour<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[1]</a></sup><sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.realtor.com/living/personal-finance/is-it-worth-it-adding-a-deck/" target="_blank" rel="noopener noreferrer">[2]</a></sup>.
              </p>
              <p>
                At this rate, a small 12×16-ft deck (192 sq ft) runs around <strong>$6,000–$10,000</strong> in total. Higher-end materials like cedar or composite raise the price (cedar decks about $40–$70/sqft, composite $55–$85/sqft<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[1]</a></sup>). This article explains those ranges, breaking down costs by size and material, and covers permit rules and real Calgary examples. 
              </p>
              <p className="italic text-gray-500">— Busy Beaver Construction (Calgary Deck Specialists)</p>
              
              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 font-secondary border-b pb-4">Deck Building Costs in Calgary at a Glance</h2>
              <p>
                Below is a summary of typical deck costs. These are <strong>illustrative averages</strong> based on Calgary market data, including Busy Beaver project history and industry sources<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[1]</a></sup><sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.realtor.com/living/personal-finance/is-it-worth-it-adding-a-deck/" target="_blank" rel="noopener noreferrer">[2]</a></sup>.
              </p>

              {/* Styled Table 1: Deck Size */}
              <div className="overflow-x-auto my-8 shadow-sm rounded-lg border border-gray-200">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-900 text-white">
                      <th className="p-4 font-bold font-secondary">Deck Size</th>
                      <th className="p-4 font-bold font-secondary">Approx. Area</th>
                      <th className="p-4 font-bold font-secondary">Price (Material + Labor)</th>
                      <th className="p-4 font-bold font-secondary">Example Features</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-medium text-gray-900">Small Deck</td>
                      <td className="p-4 text-gray-600">~100–200 sq ft</td>
                      <td className="p-4 font-bold text-beaver-green">$3,000–$10,000</td>
                      <td className="p-4 text-gray-600">Simple ground-level deck, no rail</td>
                    </tr>
                    <tr className="bg-gray-50 hover:bg-gray-100 transition-colors">
                      <td className="p-4 font-medium text-gray-900">Medium Deck</td>
                      <td className="p-4 text-gray-600">~200–400 sq ft</td>
                      <td className="p-4 font-bold text-beaver-green">$10,000–$20,000</td>
                      <td className="p-4 text-gray-600">Include railing, stairs, basic layout</td>
                    </tr>
                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-medium text-gray-900">Large Deck</td>
                      <td className="p-4 text-gray-600">~400+ sq ft</td>
                      <td className="p-4 font-bold text-beaver-green">$20,000–$50,000+</td>
                      <td className="p-4 text-gray-600">Multi-level or complex design</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Styled Table 2: Material Type */}
              <div className="overflow-x-auto my-8 shadow-sm rounded-lg border border-gray-200">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-900 text-white">
                      <th className="p-4 font-bold font-secondary">Material Type</th>
                      <th className="p-4 font-bold font-secondary">Typical Cost (Material Only)</th>
                      <th className="p-4 font-bold font-secondary">Typical Total Cost (Material + Labour)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-medium text-gray-900">Pressure-Treated Wood</td>
                      <td className="p-4 text-gray-600">$15–$25 per sq ft<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[1]</a></sup></td>
                      <td className="p-4 font-bold text-beaver-green">$30–$50 per sq ft <span className="text-sm font-normal text-gray-500">(low end)</span></td>
                    </tr>
                    <tr className="bg-gray-50 hover:bg-gray-100 transition-colors">
                      <td className="p-4 font-medium text-gray-900">Cedar Wood</td>
                      <td className="p-4 text-gray-600">$20–$35 per sq ft<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[1]</a></sup></td>
                      <td className="p-4 font-bold text-beaver-green">$40–$70 per sq ft <span className="text-sm font-normal text-gray-500">(mid-range)</span></td>
                    </tr>
                    <tr className="bg-white hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-medium text-gray-900">Composite (e.g. Trex)</td>
                      <td className="p-4 text-gray-600">$30–$45 per sq ft<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[3]</a></sup></td>
                      <td className="p-4 font-bold text-beaver-green">$55–$85 per sq ft <span className="text-sm font-normal text-gray-500">(high end)</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-beaver-green my-6">
                <p className="mb-0 text-gray-700">
                  <strong>Labour Rate (Calgary):</strong> $20–$45 per sq ft<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[4]</a></sup>. Depends heavily on the contractor and project complexity. <em>These rates reflect current Calgary averages. Actual quotes vary by supplier, deck complexity, and site conditions.</em>
                </p>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 font-secondary border-b pb-4">What Affects the Cost of a Deck in Calgary?</h2>
              <p>Several factors influence deck cost. Understanding them helps set expectations:</p>
              <ul className="list-disc pl-6 space-y-4 marker:text-beaver-green">
                <li><strong>Deck Size & Layout Complexity:</strong> Simply put, larger decks cost more. A 200 sq ft deck will cost roughly twice as much as a 100 sq ft deck, all else equal. Complex shapes (multi-tier levels or curves) and added features (built-in benches, lights, etc.) increase labour and material usage.</li>
                <li><strong>Material Choice – PT vs Cedar vs Composite:</strong> Material prices vary greatly. Pressure-treated wood is the most economical. Cedar costs ~1.5×–2× as much, and composite decking can be 2–3× higher<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[1]</a></sup><sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.realtor.com/living/personal-finance/is-it-worth-it-adding-a-deck/" target="_blank" rel="noopener noreferrer">[5]</a></sup>. Busy Beaver’s experience shows composite projects often run $60+ per sq ft total, while PT decks often stay near $35–$45/sq ft.</li>
                <li><strong>Ground-Level vs Elevated Decks:</strong> Ground-level decks require simpler footings and slightly less framing. An elevated deck (over 2 ft high) needs sturdier posts and sometimes additional engineering, adding 20–30% more cost for structure. The City of Calgary requires a permit for decks over 0.6m above grade<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[6]</a></sup>, reflecting these safety concerns.</li>
                <li><strong>Railings, Stairs & Built-In Features:</strong> Railings and stairs typically add $100–$200 per linear foot of deck edge. A basic set of stairs costs around $800–$1,500. Built-in benches, planters, or lighting can each add $500–$2,000.</li>
                <li><strong>Site Conditions:</strong> If the building site is sloped, rocky, or difficult to access, expect extra costs. Excavation or grading for a level deck can add $500–$2,000.</li>
              </ul>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 font-secondary border-b pb-4">Do You Need a Permit to Build a Deck in Calgary?</h2>
              <p>
                <strong>Yes, in many cases.</strong> The City of Calgary mandates permits for deck construction in these cases<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[6]</a></sup>:
              </p>
              <ul className="list-none space-y-3">
                <li className="flex gap-3"><span className="text-beaver-green font-bold">→</span> <div><strong>Building Permit Required</strong> if <em>any</em> part of the deck is higher than 0.6m (2ft) off the ground<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[6]</a></sup>. This includes adding stairs to an existing higher deck, or adding a roof/pergola.</div></li>
                <li className="flex gap-3"><span className="text-beaver-green font-bold">→</span> <div><strong>No Permit Needed</strong> if the entire deck stays at or below 0.6m height<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[7]</a></sup>. This allows for some small garden decks or platforms.</div></li>
                <li className="flex gap-3"><span className="text-beaver-green font-bold">→</span> <div><strong>Development Permit</strong> may be required for special cases: e.g. if the deck is in your front yard, or too close to property lines (under 1.2m from side, 6m from rear)<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[8]</a></sup>.</div></li>
                <li className="flex gap-3"><span className="text-beaver-green font-bold">→</span> <div><strong>Permit Fees:</strong> A standard deck permit costs <strong>$205.92</strong><sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[9]</a></sup>. If a development permit is needed, add $550. Building without a required permit can result in orders to demolish the deck and fines.</div></li>
              </ul>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 font-secondary border-b pb-4">Pressure-Treated vs Cedar vs Composite — Which Is Right for Calgary?</h2>
              <p>Calgary’s climate (cold winters, freeze-thaw cycles, intense sun in summer) affects material choice:</p>
              <ul className="list-disc pl-6 space-y-4 marker:text-beaver-green">
                <li><strong>Pressure-Treated Lumber:</strong> The most budget-friendly option. Prices ~$15–$25/sqft for materials<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[1]</a></sup>. Treated wood resists rot but will eventually weather gray and needs staining every few years. Busy Beaver often recommends PT wood for ground-level decks or secondary areas.</li>
                <li><strong>Cedar Wood:</strong> Naturally beautiful and moderately decay-resistant. Material runs ~$20–$35/sqft<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[1]</a></sup>. In Calgary, cedar handles freeze-thaw well, but it can split without proper sealing. Popular for mid-range budgets who want a premium wood feel.</li>
                <li><strong>Composite Decking (e.g. Trex, Fiberon):</strong> High-end, virtually maintenance-free, lasting decades<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.realtor.com/living/personal-finance/is-it-worth-it-adding-a-deck/" target="_blank" rel="noopener noreferrer">[10]</a></sup>. Material costs ~$30–$45/sqft<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[3]</a></sup>. Calgary’s sun and snow make composite attractive since it won’t warp or need yearly staining. Total installed cost can be double wood (<strong>$55–$85/sqft</strong><sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[3]</a></sup>), but we highly recommend it for customers prioritizing low upkeep.</li>
              </ul>

              {/* Shaded Callout Box for Real Examples */}
              <div className="bg-gray-100 rounded-xl p-8 my-12 border border-gray-200">
                <h2 className="text-2xl font-bold mb-6 font-secondary text-gray-900">Real Deck Project Examples from Calgary</h2>
                
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-beaver-green">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Example 1: 200 sq ft Pressure-Treated Deck (SE Calgary)</h3>
                    <p className="text-gray-700 mb-0">A client in Lake Bonavista wanted a small ground-level deck off their back door. We built a <strong>200 sq ft PT wood deck</strong> with minimal railings and one step. Total cost was about <strong>$8,000</strong> (materials + labor). No permit was needed since it stayed under 0.6m height.</p>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-beaver-green">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Example 2: 400 sq ft Composite Deck with Railing (NW Calgary)</h3>
                    <p className="text-gray-700 mb-0">In Varsity, a customer upgraded their yard with a <strong>400 sq ft deck</strong>. We used Trex composite boards, added railing, and built stairs. Total cost: <strong>$32,000</strong>. Breakdown: composite materials ~$14,000, railing/stairs ~$5,000, labour ~$13,000. Permit required ($205 fee).</p>
                  </div>
                  
                  <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-beaver-green">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Example 3: 600 sq ft Multi-Level Cedar Deck (SW Calgary)</h3>
                    <p className="text-gray-700 mb-0">A multi-tier cedar deck in Springbank Hill spanning two levels with custom angles, built-in benches, full railing, and two stairways. This complex project cost about <strong>$45,000</strong>. Materials were $25,000 and labour was $20,000. Permits were required.</p>
                  </div>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 font-secondary border-b pb-4">Does a Deck Add Value to a Calgary Home?</h2>
              <p>
                Yes. Industry data shows decks have an excellent return on investment. A recent report found that on average, homeowners recoup about <strong>95%</strong> of a wood deck’s cost when selling<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.realtor.com/living/personal-finance/is-it-worth-it-adding-a-deck/" target="_blank" rel="noopener noreferrer">[11]</a></sup>. Realtors note even a modest deck adds perceived value (e.g. roughly $5,000 extra resale value in one market<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.realtor.com/living/personal-finance/is-it-worth-it-adding-a-deck/" target="_blank" rel="noopener noreferrer">[12]</a></sup>). In Calgary’s housing market, outdoor living is highly valued. While ROI varies by neighbourhood and deck quality, a well-built deck is considered a “definite bonus” on the market<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.realtor.com/living/personal-finance/is-it-worth-it-adding-a-deck/" target="_blank" rel="noopener noreferrer">[13]</a></sup>.
              </p>

              {/* High-End Dark CTA Box */}
              <div className="bg-gray-900 text-white rounded-xl p-8 my-12 shadow-xl border-l-4 border-beaver-green">
                <h2 className="text-2xl font-bold mb-4 font-secondary text-beaver-green">How to Get an Accurate Deck Quote in Calgary</h2>
                <p className="mb-4 text-gray-300">
                  For a precise estimate, you need a pro’s assessment. When requesting quotes, ask contractors to itemize: lumber, hardware, labour, and permit fees. Ensure they include site prep and clean-up. Beware of abnormally low bids that skip code requirements.
                </p>
                <p className="text-gray-300 mb-6">
                  A reputable <a href="/" onClick={(e) => handleNavigation(e, '/')} className="text-beaver-green font-bold hover:underline underline-offset-4 decoration-beaver-green/50 transition-all">deck builder</a> (like Busy Beaver) will schedule a site visit, review city regulations to verify permit scope, and then provide a detailed written quote. We can be reached via <strong>(403) 286-5400</strong> or through our free estimate page.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="tel:4032865400" className="inline-flex justify-center items-center px-6 py-3 bg-white text-black font-bold rounded shadow-lg hover:bg-gray-100 transition-all duration-300 font-accent">
                    Call (403) 286-5400
                  </a>
                  <a href="/estimate" onClick={(e) => handleNavigation(e, '/estimate')} className="inline-flex justify-center items-center px-6 py-3 bg-beaver-green text-black font-bold rounded shadow-lg hover:brightness-110 transition-all duration-300 font-accent">
                    Get a Free Online Estimate
                  </a>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 font-secondary border-b pb-4">FAQ — Deck Building Costs in Calgary</h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">How much does it cost to build a 12×16 deck in Calgary?</h4>
                  <p>A 12×16 deck is 192 sq ft. At ~$30–$50 per sq ft (PT wood, simple design), expect <strong>$6,000–$10,000 total</strong> (materials + labour). If you add a railing and stairs, budget a few thousand more. Composite or cedar decks of this size could be $10,000–$15,000<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[1]</a></sup>.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">What is the cheapest way to build a deck in Calgary?</h4>
                  <p>Keep it small and basic. A ground-level deck made of pressure-treated lumber (no railing and minimal stairs) is the cheapest option. Avoid extras like built-in benches or lighting. Even so, material and permit costs mean a very basic deck still runs several thousand dollars.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">How long does it take to build a deck in Calgary?</h4>
                  <p>A small deck (100–200 sq ft) typically takes <strong>2–4 days</strong> of crew time. Medium decks (300–400 sq ft) take ~<strong>1–2 weeks</strong>. Complex or multi-level decks may need 2–3 weeks. Weather can delay schedules, so builders often plan a bit longer.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">How much does composite decking cost compared to wood in Calgary?</h4>
                  <p>Composite boards cost roughly <strong>2–3 times more</strong> than pressure-treated lumber. Material prices are about $30–$45/sqft for composite vs. $15–$25 for treated wood<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[1]</a></sup>. Labour to install composite is also higher<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer">[14]</a></sup>. In total, composite projects often end up around $60–$85 per sq ft.</p>
                </div>
              </div>

              {/* Clean Reference List */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 font-secondary">Sources & References</h3>
                <ul className="text-sm text-gray-500 space-y-2 break-all">
                  <li>[1], [3], [4], [14] <a href="https://www.homestars.com/gardening-outdoors/price-guides/labour-cost-for-deck-building" target="_blank" rel="noopener noreferrer" className="hover:text-beaver-green underline">HomeStars: Affordable Deck Build Cost/Sq Ft Explained</a></li>
                  <li>[2], [5], [10], [11], [12], [13], [15] <a href="https://www.realtor.com/living/personal-finance/is-it-worth-it-adding-a-deck/" target="_blank" rel="noopener noreferrer" className="hover:text-beaver-green underline">Realtor.com: Is Adding a Deck A Good Investment?</a></li>
                  <li>[6], [7], [8], [9] <a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer" className="hover:text-beaver-green underline">City of Calgary: Decks - Permits and Application Requirements</a></li>
                </ul>
              </div>

            </article>
            
            {/* Sticky Sidebar Gallery */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold mb-6 font-secondary text-gray-900">Project Inspiration</h3>
                
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
                  {[
                    "/assets/images/Decks/Composite Decks/Timbertech-composite-deck-with-Suncoast-louvered-roof-and-screens.jpg",
                    "/assets/images/Decks/Composite Decks/Outdoor-hot-tub-area-with-covered-lounging-space.jpg",
                    "/assets/images/Pergola/Modern-Pergola-design-for-outdoor-seating-area.jpg",
                    "/assets/images/Pergola/Custom-Cedar-Pergola-for-outdoor-Hot-Tub-area.jpg",
                    "/assets/images/Decks/Wood Decks/Simple-ground-level-garden-deck.jpg",
                    "/assets/images/Decks/Composite Decks/Timbertech-deck-with-PT-wood-skirting-for-underdeck-storage.jpg",
                    "/assets/images/Privacy Walls/Custom-Cedar-Privacy-wall-with-Stained-Glass-inserts.jpg",
                    "/assets/images/Pergola/Cedar-Gazebo-with-shingled-roof.jpg",
                    "/assets/images/Other/Living Spaces/Custom-Outdoor-Kitchen-in-Cedar.jpg",
                    "/assets/images/Other/Living Spaces/Outdoor-open-air-Gazebo-with-LED-lighting-for-evening-entertainment.jpg",
                    "/assets/images/Decks/Composite Decks/Timbertech-Terrain-multi-level-deck-in-Brown-Oak-trim-and-Silver-Maple-surface.-LED-strip-lighting-on-stairs.jpg",
                    "/assets/images/Other/Living Spaces/Multi-function-Outdoor-Living-space-with-BBQ-deck-and-lower-seating-and-dining-area.jpg"
                  ].map((src, index) => (
                    <div key={index} className="overflow-hidden rounded-lg h-48 lg:h-56 group cursor-pointer shadow-sm">
                      <img 
                        src={src}
                        alt={`Inspiration gallery image ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 loading-lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </aside>
            
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}