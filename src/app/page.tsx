import ImageCarousel from "../components/ui/image-carousel";

export default function Home() {
  // Sample images for the carousel - replace with your actual images
  const carouselImages = [
    {
      src: "/api/placeholder/1920/1080",
      alt: "Scientific Laboratory Equipment",
      title: "Scientific Excellence",
      description: "Advanced laboratory equipment for precision research and analysis"
    },
    {
      src: "/api/placeholder/1920/1080",
      alt: "Industrial Manufacturing Solutions",
      title: "Industrial Solutions",
      description: "Cutting-edge manufacturing equipment for modern industries"
    },
    {
      src: "/api/placeholder/1920/1080",
      alt: "Quality Control Systems",
      title: "Quality Assurance",
      description: "Comprehensive testing and measurement solutions"
    },
    {
      src: "/api/placeholder/1920/1080",
      alt: "Technical Support Services",
      title: "Expert Support",
      description: "Professional technical support and maintenance services"
    }
  ];

  return (
    <div>
      <ImageCarousel 
        images={carouselImages}
        autoPlay={true}
        autoPlayInterval={6000}
      />
      {/* What Makes Us Unique */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">What Makes Us Unique</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Our Commitment to Excellence</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-3 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-lg text-neutral-dark">Advanced manufacturing practices and cutting-edge technology</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-3 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-lg text-neutral-dark">Strict quality-control systems ensuring precision and reliability</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-3 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-lg text-neutral-dark">Two decades of expertise in scientific glass manufacturing</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-3 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-lg text-neutral-dark">Commitment to exceeding industry standards and expectations</span>
                </li>
              </ul>
            </div>
            <div className="bg-neutral p-8 rounded-xl border border-border">
              <h4 className="text-xl font-semibold text-foreground mb-4">Our Quality Promise</h4>
              <p className="text-neutral-dark mb-4">
                Quality has always been our highest priority. At Plaza, we constantly evaluate and 
                improve our processes to ensure we deliver only the best.
              </p>
              <p className="text-neutral-dark">
                Our operations are backed by recognized certifications and continuous improvement 
                initiatives that reinforce our commitment to excellence, consistency, and customer trust.
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* Network & Presence */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Our Network</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-neutral-dark mb-8 text-center">
              With a <strong>pan-India presence</strong>, Plaza Industrial Corporation has built a strong and 
              reliable distribution network.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-card rounded-xl shadow-lg border border-border">
                <div className="w-16 h-16  bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-primary-light">
                  <span className="text-primary text-2xl">🏭</span>
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Manufacturing Unit</h3>
                <p className="text-neutral-dark">Delhi, India</p>
              </div>
              
              <div className="text-center p-6 bg-card rounded-xl shadow-lg border border-border">
                <div className="w-16 h-16  bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-primary-light">
                  <span className="text-primary text-2xl">🏢</span>
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Sales Office</h3>
                <p className="text-neutral-dark">Delhi, India</p>
              </div>
              
              <div className="text-center p-6 bg-card rounded-xl shadow-lg border border-border">
                <div className="w-16 h-16  bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4  border-2 border-primary-light">
                  <span className="text-primary text-2xl">🚚</span>
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Distribution Network</h3>
                <p className="text-neutral-dark">Pan-India Coverage</p>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-neutral rounded-xl border border-border">
              <p className="text-lg text-neutral-dark text-center">
                Supported by numerous <strong>dealers and distributors</strong>, we are able to meet 
                customer requirements quickly and efficiently across India.
          </p>
        </div>
      </div>
        </div>
      </section>

      {/* Our Promise */}
      <section className="py-16 bg-neutral">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Our Promise</h2>
            <p className="text-lg md:text-xl text-neutral-dark mb-8">
              At Plaza Industrial Corporation, we don't just manufacture products — <strong>we build trust</strong>. 
              With a focus on <strong>quality, innovation, and long-term relationships</strong>, we remain 
              dedicated to serving our customers and contributing to the growth of the scientific and 
              medical testing community.
            </p>
            
            <div className="bg-card p-8 rounded-xl shadow-lg border border-border">
              <h3 className="text-2xl font-semibold text-card-foreground mb-6">Our Commitment</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="w-12 h-12  rounded-full flex items-center justify-center mx-auto mb-3 border-2 border-primary-light">
                    <span className="text-white text-xl">🎯</span>
                  </div>
                  <h4 className="font-semibold text-card-foreground mb-2">Quality</h4>
                  <p className="text-neutral-dark text-sm">Highest standards of precision and reliability</p>
                </div>
                <div>
                  <div className="w-12 h-12  rounded-full flex items-center justify-center mx-auto mb-3 border-2 border-primary-light">
                    <span className="text-white text-xl">💡</span>
                  </div>
                  <h4 className="font-semibold text-card-foreground mb-2">Innovation</h4>
                  <p className="text-neutral-dark text-sm">Continuous improvement and technological advancement</p>
                </div>
                <div>
                  <div className="w-12 h-12  rounded-full flex items-center justify-center mx-auto mb-3 border-2 border-primary-light">
                    <span className="text-white text-xl">🤝</span>
                  </div>
                  <h4 className="font-semibold text-card-foreground mb-2">Relationships</h4>
                  <p className="text-neutral-dark text-sm">Long-term partnerships and customer satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
