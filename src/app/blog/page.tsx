import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'

interface BlogPostPreviewProps {
  title: string
  summary: string
  image: string
  date: string
  index: number
}

function BlogPostPreview({ title, summary, image, date, index }: BlogPostPreviewProps) {
  return (
    <div className="bg-white shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="h-[250px] overflow-hidden">
        <img 
          src={image}
          alt={title}
          className="object-cover w-full h-full"
        />
      </div>
      <div className="p-6">
        <p className="text-xs text-beaver-green font-medium mb-2 font-accent">
          {date}
        </p>
        <h2 className="text-xl font-bold mb-4 text-text-dark font-secondary">
          {title}
        </h2>
        <p className="text-text-gray mb-6 font-text">
          {summary}
        </p>
        {/* Next.js Link replaces the manual window.history routing */}
        <Link 
          href={`/blog/${index}`} 
          className="text-beaver-green hover:underline font-medium inline-flex items-center font-accent"
        >
          Read full article: {title}
          <i className="fas fa-arrow-right ml-2 text-xs"></i>
        </Link>
      </div>
    </div>
  )
}

export default function BlogIndex() {
  // Blog posts data
  const blogPosts = [
    {
      title: "ADDING A DECK TO YOUR CALGARY HOME",
      summary: "A well-designed deck is more than just an addition to your home—it's an extension of your living space that enhances both your property's value and your quality of life. For Calgary homeowners, adding a custom deck provides a perfect outdoor retreat during our beautiful but short summer months.",
      image: "/assets/images/2020/04/MG_0061.jpg",
      date: "April 12, 2023"
    },
    {
      title: "3 ADDITIONS TO TRANSFORM YOUR YARD",
      summary: "Your backyard is a canvas of unlimited potential—an extension of your home waiting to be transformed into a personalized retreat. In Calgary's climate, making the most of your outdoor space during our precious warm months is especially important.",
      image: "/assets/images/2020/04/MG_0252.jpg",
      date: "May 18, 2023"
    },
    {
      title: "HOW TO UPGRADE YOUR PATIO THIS SUMMER",
      summary: "As summer approaches in Calgary, homeowners are eager to maximize their outdoor living spaces. A well-designed patio creates the perfect setting for summer barbecues, family gatherings, or peaceful mornings with coffee.",
      image: "/assets/images/2020/04/MG_0857.jpg",
      date: "June 5, 2023"
    }
  ]
  
  return (
    <main>
      <Header />
      
      <section className="py-16 md:py-24 bg-[#f8f8f8]">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 text-center text-text-dark font-primary">
            Our Blog
          </h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {blogPosts.map((post, i) => (
              <BlogPostPreview 
                key={i}
                title={post.title}
                summary={post.summary}
                image={post.image}
                date={post.date}
                index={i + 1}
              />
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-beaver-green/10 p-8 md:p-12 rounded-lg max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-text-dark font-secondary">
              Ready to Start Your Next Outdoor Project?
            </h2>
            <p className="mb-8 text-base md:text-lg text-text-gray font-text">
              Whether you're looking to build a new deck, transform your backyard, or upgrade your patio, 
              our team of experts is here to help with 25 years of experience serving Calgary.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href="/contact" 
                className="bg-beaver-green text-black px-6 py-3 uppercase text-sm rounded hover:brightness-110 transition-all duration-300 inline-block font-accent"
              >
                CONTACT US
              </Link>
              <Link 
                href="/estimate" 
                className="bg-black text-white px-6 py-3 uppercase text-sm rounded hover:bg-gray-800 transition-all duration-300 inline-block font-accent"
              >
                GET FREE ESTIMATE
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}