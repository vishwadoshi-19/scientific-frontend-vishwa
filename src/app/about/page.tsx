'use client';

import CertificateGallery from '@/components/ui/certificate-gallery';

export default function About() {
  const certificates = [
    {
      id: 'iso-9001-2015',
      name: 'ISO 9001:2015 Quality Management System',
      imageUrl: '/iso-test.jpg',
      pdfUrl: '/ISO CERTIFICATE.pdf',
      description: 'Quality Management System Certification'
    },
    {
      id: 'ce-certificate',
      name: 'CE Certificate of Compliance',
      imageUrl: '/ce-test.jpg',
      pdfUrl: '/CE CERTIFICATE.pdf',
      description: 'European Conformity Certificate'
    },
    {
      id: 'is-3099',
      name: 'Bureau of Indian Standards (IS 3099)',
      imageUrl: '/ce-test.jpg',
      pdfUrl: '/CE CERTIFICATE.pdf',
      description: 'European Conformity Certificate'
    }
  ];

  // Debug: Log the certificate data
  console.log('Certificate data:', certificates);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-secondary text-white py-16 pt-32">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About Plaza Industrial Corporation
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-4xl mx-auto text-gray-200">
            Trusted Manufacturer of Microscope Glass Slides, Cover Glasses, and Slide Storage Boxes under the well-recognized <span className="font-semibold text-primary-light">PLAZA</span> brand
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-base">
            <div className=" bg-opacity-20 px-6 py-3 rounded-lg border border-primary-light border-opacity-30 ">
              <span className="font-semibold">Founded:</span> 2001
            </div>
            <div className=" bg-opacity-20 px-6 py-3 rounded-lg border border-primary-light border-opacity-30">
              <span className="font-semibold">Location:</span> Delhi, India
            </div>
            <div className=" bg-opacity-20 px-6 py-3 rounded-lg border border-primary-light border-opacity-30">
              <span className="font-semibold">Experience:</span> Over Two Decades
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 bg-neutral">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">About Our Company</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-neutral-dark mb-6">
                <strong>Plaza Industrial Corporation</strong> is one of India's trusted manufacturers of 
                <strong> Microscope Glass Slides, Cover Glasses, and Slide Storage Boxes</strong> under the 
                well-recognized <strong className="text-primary">PLAZA</strong> brand. With over <strong>two decades of expertise</strong>, 
                we are committed to delivering products that uphold the highest standards of precision, clarity, and quality.
              </p>
              
              <p className="text-lg text-neutral-dark mb-6">
                Founded in <strong>2001</strong> by <strong>Mr. Vinod Kumar Aggarwal</strong>, a visionary 
                entrepreneur with a passion for scientific innovation, Plaza Industrial Corporation began its 
                journey with a small manufacturing unit in <strong>Delhi, India</strong>. Guided by his 
                foresight and dedication, the company has grown into a respected name in the 
                <strong> scientific, research, and medical supply industry</strong>.
              </p>

              <p className="text-lg text-neutral-dark mb-6">
                From day one, our mission has been clear: to produce <strong>world-class Microscope Slides 
                and Cover Glasses</strong> that not only meet but consistently <strong>exceed industry 
                expectations</strong>. Over the years, we have embraced modern manufacturing practices, 
                advanced technologies, and strict quality-control systems to ensure every product delivers 
                <strong> accuracy, reliability, and durability</strong>.
              </p>

              <p className="text-lg text-neutral-dark">
                Today, under the leadership of <strong>Mr. Vinod Kumar Aggarwal</strong> and his son 
                <strong> Mr. Vinay Aggarwal</strong>, Plaza Industrial Corporation continues to serve the 
                <strong> testing and research industry</strong> by manufacturing products that meet the most 
                <strong> basic yet essential requirements of laboratories, hospitals, and research institutions</strong> 
                across India.
              </p>
            </div>
          </div>
        </div>
      </section>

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

      {/* Quality Certifications */}
      <section className="py-16 bg-neutral">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Quality Certifications</h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-neutral-dark mb-8 text-center">
              Our operations are backed by recognized certifications that reinforce our commitment to 
              <strong> excellence, consistency, and customer trust</strong>.
            </p>
            
            

            <CertificateGallery certificates={certificates} />

            {/* <div className="bg-card p-6 rounded-xl shadow-lg border border-border">
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Additional Certifications</h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  <span className="text-neutral-dark"><strong>Bureau of Indian Standards (IS 3099)</strong> - for Glass Slides & Cover Glasses</span>
                </li>
              </ul>
            </div> */}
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
