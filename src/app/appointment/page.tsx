"use client";

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AssociationsAndSuppliers } from '@/components/AssociationsAndSuppliers'
import { useEffect } from 'react'

export default function Appointment() {

  // Safely inject the Jobber script after the component mounts
  useEffect(() => {
    // Prevent injecting multiple times if the user navigates back and forth
    const scriptId = 'jobber-embed-script';
    if (document.getElementById(scriptId)) return;

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = "https://d3ey4dbjkt2f6s.cloudfront.net/assets/static_link/work_request_embed_snippet.js";
    // Jobber's custom attributes
    script.setAttribute('clienthub_id', "ccbd065d-bdd6-4f24-81ec-265003352865-185013");
    script.setAttribute('form_url', "https://clienthub.getjobber.com/client_hubs/ccbd065d-bdd6-4f24-81ec-265003352865/public/work_request/embedded_work_request_form?form_id=185013");
    script.async = true;

    document.body.appendChild(script);

    return () => {
      // Clean up the script if the user leaves the page
      const existingScript = document.getElementById(scriptId);
      if (existingScript && document.body.contains(existingScript)) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center">
        <img 
          src="/assets/images/Decks/Composite Decks/timbertech-composite-stock.jpg"
          alt="Custom TimberTech composite deck installation by Busy Beaver Construction in Calgary"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />        
        <div className="relative z-10 mt-64 text-center">
          <div className="inline-block bg-busy-green rounded py-3 mx-4 px-4 lg:px-8 shadow-lg">
            <p className="text-white text-base font-medium rounded">The Longest Operating Deck Builder in Calgary</p>
          </div>
        </div>
      </section>

      {/* Appointment Content */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <h1 className="text-center text-5xl lg:text-6xl font-primary mb-10 text-text-dark">Request an Onsite Estimate</h1>
          
          <div className="max-w-3xl mx-auto">
            <p className="text-center mb-8 text-gray-600 font-text text-lg">
              Request a consultation with Busy Beaver Construction using our online form below. 
              Tell us about your project, and we'll be in touch to schedule an appointment.
            </p>
            
            {/* Jobber Widget Container */}
            <div className="border border-gray-200 rounded-lg shadow-sm p-6 bg-white relative min-h-[800px]">
              
              {/* Jobber CSS */}
              <link rel="stylesheet" href="https://d3ey4dbjkt2f6s.cloudfront.net/assets/external/work_request_embed.css" media="screen" />
              
              {/* Target DIV exactly as Jobber provided it */}
              <div id="ccbd065d-bdd6-4f24-81ec-265003352865-185013"></div>
              
            </div>
            
            <div className="mt-8 text-center text-base text-gray-500 font-text">
              <p>If you prefer to request a consultation by phone, please call us at <a href="tel:4032865400" className="text-beaver-red font-bold hover:underline">(403) 286-5400</a></p>
            </div>
          </div>
        </div>
      </section>
      
      <AssociationsAndSuppliers />
      <Footer />
    </main>
  )
}