"use client";
import React, { useState } from "react";

// Main Component
export default function MicroscopeGlassSlidesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products = [
    {
      id: 'isi-certified',
      category: 'certified',
      name: 'ISI Certified Glass Slides',
      subtitle: 'As per IS 3099 (Part 2)',
      size: '76mm x 26mm (±1mm)',
      thickness: '1.1mm (+0.1/-0.2mm)',
      requirement: '0.95mm to 1.55mm',
      badge: 'ISI Certified'
    },
    {
      id: 'deluxe',
      category: 'premium',
      name: 'Deluxe Glass Slides',
      size: '76mm x 26mm (±1mm)',
      thickness: '1.25mm (±0.1mm)',
      badge: 'Premium'
    },
    {
      id: 'special',
      category: 'standard',
      name: 'Special Glass Slides',
      size: '75mm x 25mm (±1mm)',
      thickness: '1.35mm (±0.1mm)',
      badge: 'Standard'
    },
    {
      id: 'super',
      category: 'premium',
      name: 'Super Glass Slides',
      size: '75mm x 24mm (±2mm)',
      thickness: '1.35mm (±0.1mm)',
      badge: 'Super Quality'
    },
    {
      id: 'frosted',
      category: 'specialty',
      name: 'Frosted Glass Slides',
      size: '75mm x 25mm (±1mm)',
      thickness: '1.35mm (±0.1mm)',
      description: 'One end has 19mm fine frosted surface on both sides for marking',
      badge: 'Frosted'
    },
    {
      id: '7101',
      category: 'specialty',
      name: '7101 Glass Slide',
      size: '75mm x 25mm (±1mm)',
      thickness: '1.35mm (±0.1mm)',
      description: 'Glass Slides with Butter Paper Between Each Slide & Vacuum-Packed Packet',
      packaging: 'Single-Flap Packet',
      badge: 'Vacuum Packed'
    },
    {
      id: 'super-deluxe',
      category: 'premium',
      name: 'Special Super Deluxe',
      size: '75mm x 25mm (±1mm)',
      thickness: '1mm-1.10mm',
      badge: 'Super Deluxe'
    },
    {
      id: '7107',
      category: 'specialty',
      name: '7107 Frosted Slide',
      size: '76.2mm x 25.4mm (±1mm)',
      thickness: '1mm-1.2mm',
      description: 'Frosted Glass Slides with Butter Paper Between Each Slide & Vacuum-Packed Packet. One end has 19mm fine frosted surface on both sides for marking',
      badge: 'Frosted + Vacuum'
    },
    {
      id: '7105',
      category: 'specialty',
      name: '7105 Frosted Slide',
      size: '76.2mm x 25.4mm (1"x3")',
      thickness: '1mm-1.2mm',
      description: 'Frosted Glass Slides with Butter Paper Between Each Slide & Vacuum-Packed Packet. One end has 19mm fine frosted surface on one side for marking',
      badge: 'One-Side Frosted'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products', count: products.length },
    { id: 'certified', name: 'ISI Certified', count: products.filter(p => p.category === 'certified').length },
    { id: 'premium', name: 'Premium', count: products.filter(p => p.category === 'premium').length },
    { id: 'standard', name: 'Standard', count: products.filter(p => p.category === 'standard').length },
    { id: 'specialty', name: 'Specialty', count: products.filter(p => p.category === 'specialty').length }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white pt-32 pb-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Microscope Glass Slides
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-300">
            Premium quality glass slides crafted with precision for optimal clarity and transparency. 
            Designed for professional microscopic examinations with accuracy and reliability.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ ISI Certified</span>
            </div>
            <div className="bg-white text-gray-800 px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Premium Quality</span>
            </div>
            <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Wide Range</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose Our Glass Slides?</h2>
            <div className="h-0.5 w-24 mx-auto bg-red-600"></div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="text-center p-6 group hover:shadow-lg rounded-lg transition-all">
              <div className="bg-gradient-to-br from-red-600 to-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Premium Quality</h3>
              <p className="text-gray-600">Hand-picked glass sheets ensuring optimal clarity</p>
            </div>
            
            <div className="text-center p-6 group hover:shadow-lg rounded-lg transition-all">
              <div className="bg-gradient-to-br from-red-600 to-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Precision Crafted</h3>
              <p className="text-gray-600">Uniform size with carefully ground edges</p>
            </div>
            
            <div className="text-center p-6 group hover:shadow-lg rounded-lg transition-all">
              <div className="bg-gradient-to-br from-red-600 to-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Contamination-Free</h3>
              <p className="text-gray-600">Lint-free packaging maintaining pristine condition</p>
            </div>

            <div className="text-center p-6 group hover:shadow-lg rounded-lg transition-all">
              <div className="bg-gradient-to-br from-red-600 to-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 7H7v6h6V7z"/>
                  <path fillRule="evenodd" d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Wide Range</h3>
              <p className="text-gray-600">Various sizes and qualities to meet all needs</p>
            </div>
          </div>

          {/* Key Features */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 shadow-inner">
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-800">Product Features</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Meticulously crafted using top-quality, hand-picked glass sheets</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Ensuring optimal clarity and transparency</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Designed with precision, uniform size and carefully ground edges</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Safe handling and seamless insertion into microscopes</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Carefully packaged in lint-free materials</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Pre-cleaned and ready for use</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog */}
      <section id="products" className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Product Range</h2>
            <p className="text-lg max-w-2xl mx-auto text-gray-600">
              We cater to a wide range of client needs by offering a diverse selection of microscope glass slides in various sizes and qualities
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center mb-8 gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all transform hover:scale-105 ${
                  selectedCategory === category.id 
                    ? 'bg-red-600 text-white shadow-lg' 
                    : 'text-gray-600 bg-white hover:shadow-md border border-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="relative">
                  <div className="h-48 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                    <div className="text-6xl">🔬</div>
                  </div>
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                    {product.badge}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {product.name}
                  </h3>
                  
                  {product.subtitle && (
                    <p className="text-sm text-red-600 mb-3 font-medium">
                      {product.subtitle}
                    </p>
                  )}

                  <div className="space-y-2 mb-4 bg-gray-50 p-3 rounded-lg">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Size:</span>
                      <span className="text-gray-600">{product.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Thickness:</span>
                      <span className="text-gray-600">{product.thickness}</span>
                    </div>
                    {product.requirement && (
                      <div className="flex justify-between">
                        <span className="font-medium text-gray-700">Requirement:</span>
                        <span className="text-gray-600">{product.requirement}</span>
                      </div>
                    )}
                    {product.packaging && (
                      <div className="flex justify-between">
                        <span className="font-medium text-gray-700">Packaging:</span>
                        <span className="text-gray-600">{product.packaging}</span>
                      </div>
                    )}
                  </div>

                  {product.description && (
                    <p className="text-sm text-gray-600 mb-4 bg-blue-50 p-3 rounded-lg">
                      {product.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging Information */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Packaging Details</h2>
            <div className="h-0.5 w-24 mx-auto bg-red-600"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Standard Packaging</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Each packet contains 50 slides</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">50/100 packets securely packed in corrugated box</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Sealed with tape and protected by bags</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Designed for easy handling and transportation</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Quality Notes</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="bg-yellow-500 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">!</span>
                    </div>
                    <span className="text-gray-700">Slight variation in size up to ±1mm and thickness up to ±0.1mm</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Glass slides are pre-cleaned and ready for use</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Custom sizes available upon request</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Corrugated Box Details */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Corrugated Box Details (Approx.)</h3>
              <div className="overflow-x-auto">
                <table className="w-full bg-white rounded-lg shadow-md overflow-hidden">
                  <thead>
                    <tr className="bg-red-600 text-white">
                      <th className="text-left py-4 px-6 font-semibold">Packaging Of</th>
                      <th className="text-left py-4 px-6 font-semibold">50 packets</th>
                      <th className="text-left py-4 px-6 font-semibold">100 packets</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 text-gray-800 font-medium">Size (LxBxH)</td>
                      <td className="py-4 px-6 text-gray-600">13.5 x 7.0 x 6.5 inch</td>
                      <td className="py-4 px-6 text-gray-600">17 x 7.0 x 11 inch</td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 text-gray-800 font-medium">Weight</td>
                      <td className="py-4 px-6 text-gray-600">15 kgs</td>
                      <td className="py-4 px-6 text-gray-600">30 kgs</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}