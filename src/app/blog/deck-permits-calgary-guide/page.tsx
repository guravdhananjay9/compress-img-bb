import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export default function BlogPost4() {
  const sidebarImages = [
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
  ];

  return (
    <main className="bg-gray-50 min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img 
          src="/assets/images/Decks/Composite Decks/Timbertech-deck-with-PT-wood-skirting-for-underdeck-storage.jpg"
          alt="Beautiful finished deck in Calgary"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="relative z-20 mt-32 text-center max-w-4xl mx-auto px-4">
          <div className="inline-block bg-beaver-green rounded py-2 px-6 mb-6">
            <p className="text-black text-sm font-bold tracking-wider uppercase">Expert Advice</p>
          </div>
          <h1 className="text-white text-5xl lg:text-7xl font-primary drop-shadow-lg mb-4 leading-tight">
            Do I Need a Permit to Build a Deck in Calgary?
          </h1>
          <p className="text-white/90 text-lg font-medium font-accent mt-4">
            A Complete Homeowner's Guide to City Regulations
          </p>
        </div>
      </section>
      
      {/* Blog Content Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 relative">
            
            {/* Main Article Content */}
            <article className="lg:col-span-8 space-y-8 text-lg text-gray-700 leading-relaxed font-text">
              <p className="text-xl text-gray-900 leading-relaxed font-bold">
                Yes – in Calgary, most decks over 0.6 m (600 mm) above ground require a building permit<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[1]</a></sup>.
              </p>
              <p>
                The City’s guidelines state that any <em>uncovered deck</em> whose surface exceeds 0.6 m at any point must have a permit<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[1]</a></sup>. Covered decks (those with a roof or pergola) also always need a permit<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[1]</a></sup>. In practice, this means a typical raised backyard deck will need City approval before construction. At Busy Beaver Construction, we handle the permit process for every Calgary deck project so homeowners meet local rules from the start.
              </p>
              
              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 font-secondary border-b pb-4">When Do You Need a Building Permit for a Deck in Calgary?</h2>
              
              <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4 font-secondary">The 600 mm Rule Explained</h3>
              <p>
                Calgary’s building code draws the line at <strong>0.6 m (24 inches)</strong>. A new deck that is taller than this threshold – or a rebuild/extension of an existing deck above 0.6 m – requires a building permit<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[1]</a></sup>. For example, the City website explicitly says: <em>“You are building an uncovered deck whose surface is higher than 0.6 m… above grade at any point”</em> requires a permit<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[1]</a></sup>. By contrast, an uncovered deck that stays <strong>0.6 m or lower</strong> everywhere generally does <strong>not</strong> need a building permit<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[2]</a></sup>. (Keep in mind all decks still must meet setback and zoning rules even if they are low.)
              </p>
              
              <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4 font-secondary">Attached vs. Freestanding Decks</h3>
              <p>
                The attachment of a deck to your home does <strong>not</strong> change the height rule. Whether a deck is freestanding or bolted to the house, if it exceeds 0.6 m in height it needs a permit<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[1]</a></sup>. The main extra consideration is if the deck is covered (roof or pergola). The City treats any covered deck as requiring a permit<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[1]</a></sup>. In practice, that means:
              </p>
              <ul className="list-none space-y-4">
                <li className="flex gap-3"><span className="text-beaver-green font-bold">✓</span> <div><strong>Attached roofed decks:</strong> Always require a building permit (they are considered an addition to the house)<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[1]</a></sup>.</div></li>
                <li className="flex gap-3"><span className="text-beaver-green font-bold">✓</span> <div><strong>Freestanding roofed decks:</strong> If the roof is not attached to the house, small ones under 10 m² may be exempt, but larger ones need a permit. In any case, we advise treating any deck with a roof as needing a permit, and checking both building and development rules.</div></li>
              </ul>
              
              <h3 className="text-2xl font-bold text-gray-800 mt-8 mb-4 font-secondary">Do You Also Need a Development Permit?</h3>
              <p>
                Sometimes, yes. A <strong>development permit</strong> is separate from a building permit and covers land-use rules like setbacks. In Calgary, a development permit is required for a deck in a front yard or if it violates certain setbacks<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[4]</a></sup>. For example, a front-yard deck or one closer than 1.2 m to a side property line or closer than 6 m to a rear property line will need a development permit<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[4]</a></sup>. Many backyard decks on interior lots won’t trigger this, but corner lots or tight spaces might.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 font-secondary border-b pb-4">What Documents Does the City Require?</h2>
              <p>
                When you apply for a deck permit, the City of Calgary expects a complete set of drawings and plans. In general, you will need:
              </p>
              <ul className="list-disc pl-6 space-y-3 marker:text-beaver-green">
                <li><strong>Site Plan:</strong> A drawing of your lot showing the location of the proposed deck, property lines, and distances to lot lines<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[5]</a></sup>.</li>
                <li><strong>Deck Drawings:</strong> This includes a <em>plan view</em> (top-down) and a <em>cross-section</em> of the deck showing structural details. In some cases you can use the City’s “uncovered deck worksheet” instead of full drawings<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[5]</a></sup>.</li>
                <li><strong>Application Form:</strong> If you apply in person, a completed permit application form is needed<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[5]</a></sup>.</li>
                <li><strong>Additional Docs if Applicable:</strong> You may need a Public Tree Disclosure Statement<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[6]</a></sup>, a right-of-way agreement, or stamped engineer drawings for complex designs<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[6]</a></sup>. (If your deck has a roof, it may be classified as an addition, which has its own rules<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[7]</a></sup>).</li>
              </ul>
              <p>In practice, licensed contractors like Busy Beaver typically prepare these plans. If you apply on your own, City staff advise using the official checklist and guidelines<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[5]</a></sup>.</p>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 font-secondary border-b pb-4">How Much Does a Deck Permit Cost in Calgary?</h2>
              <p>The City of Calgary charges flat permit fees for decks, based on the type of permit:</p>
              <ul className="list-none space-y-4 bg-gray-50 p-6 rounded-lg border border-gray-100">
                <li className="flex gap-3"><span className="text-beaver-green font-bold">→</span> <div><strong>Building Permit:</strong> about <strong>$205.92</strong><sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[8]</a></sup>. This is the fee for any deck project requiring a building permit (regardless of materials or finish).</div></li>
                <li className="flex gap-3"><span className="text-beaver-green font-bold">→</span> <div><strong>Development Permit:</strong> <strong>$550.00</strong><sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[8]</a></sup>. Use this only if your deck triggers a development permit.</div></li>
              </ul>
              <p>
                <strong>Approval Timeline:</strong> According to the City’s online service, most residential deck permit applications are reviewed within <em>about 7 days</em><sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[9]</a></sup>. If a development permit is involved, allow about <strong>10–12 weeks</strong><sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[10]</a></sup>. Getting Busy Beaver to prepare a complete application helps avoid missing info and keep the process smooth.
              </p>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 font-secondary border-b pb-4">What Happens If You Build Without a Permit?</h2>
              <p>
                Skipping the permit can lead to serious headaches. Calgary’s bylaws allow inspectors to issue <strong>stop-work orders</strong> or even order removal of an unpermitted structure. For example, one Calgary homeowner reported that city staff confirmed no permit was pulled for a deck and sent an inspector with a likely stop-work order<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.reddit.com/r/Calgary/comments/1fvqvi8/neighbor_built_a_monstrosity_of_a_deck/" target="_blank" rel="noopener noreferrer">[11]</a></sup>. Unpermitted work must be disclosed on the real property report (RPR) when you sell, potentially harming your sale or adding costs for retroactive compliance<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.reddit.com/r/Calgary/comments/nugzyw/what_happens_if_i_do_renovations_on_my_home/" target="_blank" rel="noopener noreferrer">[12]</a></sup>.
              </p>
              <p>
                Financial penalties can be steep. Homeowners have cited fines or expensive retroactive permits when violations are found<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.reddit.com/r/Calgary/comments/nugzyw/what_happens_if_i_do_renovations_on_my_home/" target="_blank" rel="noopener noreferrer">[12]</a></sup>. (In one anecdote, a family was given 45 days to get an unpermitted garage approved or face a $100,000 fine<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.reddit.com/r/Calgary/comments/nugzyw/what_happens_if_i_do_renovations_on_my_home/" target="_blank" rel="noopener noreferrer">[14]</a></sup>.) Moreover, most home insurance policies can deny coverage for damage related to work not done to code or without inspection<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.reddit.com/r/Calgary/comments/nugzyw/what_happens_if_i_do_renovations_on_my_home/" target="_blank" rel="noopener noreferrer">[16]</a></sup>. In short, building without a permit is a gamble.
              </p>

              <div className="bg-gray-900 text-white rounded-xl p-8 my-12 shadow-xl border-l-4 border-beaver-green">
                <h2 className="text-2xl font-bold mb-4 font-secondary text-beaver-green">How Busy Beaver Construction Handles Permits for You</h2>
                <p className="mb-4 text-gray-300">
                  Busy Beaver Construction includes permit services in every deck project to take the worry off homeowners. We will typically:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-300 marker:text-beaver-green">
                  <li>Prepare all required drawings and checklists (site plan, deck plan, cross section, etc.).</li>
                  <li>Apply online or in person with the City, submitting the complete package.</li>
                  <li>Handle any follow-up requests or clarify details with city staff.</li>
                  <li>Book necessary inspections (such as framing and final inspection) once built.</li>
                </ul>
                <p className="mt-4 text-gray-300 text-sm">
                  By managing permits, we help avoid errors that can cause delays. This also gives homeowners confidence that the deck will pass inspection and not run into unexpected compliance issues.
                </p>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6 font-secondary border-b pb-4">Frequently Asked Questions</h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Can I build a small deck without a permit if it’s under 0.6 m high?</h4>
                  <p>Often yes, if the deck is completely uncovered and <strong>never exceeds 0.6 m in height</strong>, it does not need a building permit<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[2]</a></sup>. However, you still must meet zoning rules.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">How long does it take to get a deck permit in Calgary?</h4>
                  <p>If your application is complete, most homeowners hear back in about <strong>one week</strong> for a simple deck permit<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[9]</a></sup>.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Do I need to pull the permit myself, or will the contractor do it?</h4>
                  <p>Either is possible. Busy Beaver can act as the “applicant” on your behalf to prepare and submit everything.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">What are the consequences/fines for building without a permit?</h4>
                  <p>Possible outcomes include stop-work orders, retroactive permits, monetary penalties, and even demolition<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.reddit.com/r/Calgary/comments/nugzyw/what_happens_if_i_do_renovations_on_my_home/" target="_blank" rel="noopener noreferrer">[14]</a></sup>. Additionally, insurance claims may be denied.</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Do I need a permit to replace or repair an existing deck?</h4>
                  <p>Replacing decking boards typically does <em>not</em> require a permit. However, if you’re effectively rebuilding the structure or raising the height above 0.6 m, it needs a permit<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[1]</a></sup>.</p>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-4 font-secondary border-b pb-4">Calgary Deck Permit Requirements: Conclusion</h2>
              <p>
                In summary, <strong>most Calgary decks do need permits</strong>. The key trigger is the 0.6 m height rule. Permit fees are modest (about $206<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[8]</a></sup>), and the City’s review takes roughly a week<sup className="text-beaver-green font-bold ml-0.5"><a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer">[9]</a></sup>.
              </p>
              <p>
                Working with a licensed <a href="https://busybeaverconstruction.com/" target="_blank" rel="noopener noreferrer" className="text-beaver-green font-bold hover:underline transition-colors">Deck Builder in Calgary</a> like Busy Beaver Construction means permits are handled correctly giving you full confidence your deck is legal and safe.
              </p>

              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 font-secondary">Sources & References</h3>
                <ul className="text-sm text-gray-500 space-y-2 break-all">
                  <li>[1], [2], [4], [5], [6], [7], [8], [9], [10] <a href="https://www.calgary.ca/development/home-building/decks.html" target="_blank" rel="noopener noreferrer" className="hover:text-beaver-green underline">City of Calgary: Decks - Permits and application requirements</a></li>
                  <li>[3] <a href="https://axiomgeomatics.ca/articles/deck-permit-requirements-in-calgary" target="_blank" rel="noopener noreferrer" className="hover:text-beaver-green underline">Axiom Geomatics: Deck Permit Requirements in Calgary</a></li>
                  <li>[11] <a href="https://www.reddit.com/r/Calgary/comments/1fvqvi8/neighbor_built_a_monstrosity_of_a_deck/" target="_blank" rel="noopener noreferrer" className="hover:text-beaver-green underline">Reddit: Neighbor built a monstrosity of a deck</a></li>
                  <li>[12], [14], [16] <a href="https://www.reddit.com/r/Calgary/comments/nugzyw/what_happens_if_i_do_renovations_on_my_home/" target="_blank" rel="noopener noreferrer" className="hover:text-beaver-green underline">Reddit: What happens if I do renovations on my home without obtaining a permit?</a></li>
                </ul>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-2xl font-bold mb-6 font-secondary text-center md:text-left">Ready to start your project legally and stress-free?</h3>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Link href="/appointment" className="inline-flex justify-center items-center px-8 py-4 bg-beaver-green text-black font-bold rounded shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 font-accent">
                    CONTACT US TODAY
                  </Link>
                  <Link href="/estimate" className="inline-flex justify-center items-center px-8 py-4 bg-gray-900 text-white font-bold rounded shadow-lg hover:bg-black hover:shadow-xl hover:-translate-y-1 transition-all duration-300 font-accent">
                    CALCULATE YOUR PROJECT
                  </Link>
                </div>
              </div>
            </article>
            
            <aside className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold mb-6 font-secondary text-gray-900">Project Inspiration</h3>
                <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
                  {sidebarImages.map((src, index) => (
                    <div key={index} className="overflow-hidden rounded-lg h-48 lg:h-56 group cursor-pointer shadow-sm">
                      <img 
                        src={src}
                        alt={`Inspiration gallery image ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy" 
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