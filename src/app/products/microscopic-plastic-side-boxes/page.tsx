"use client";
import React, { useState } from "react";

// Main Component
export default function MicroscopePlasticSlideBoxesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products = [
    {
      id: 'storage-100-with-hinge',
      category: 'large-capacity',
      name: '100 Glass Slides Storage With Hinge',
      capacity: '100 slides',
      features: ['Easy-to-use open and close mechanisms', 'Crack-proof ABS plastic', 'PP material construction', 'Inventory sheet included'],
      packaging: '6 pieces per box (48pcs in carton)',
      badge: '100 Slides'
    },
    {
      id: 'storage-100-without-hinge',
      category: 'large-capacity',
      name: '100 Glass Slides Storage Without Hinge',
      capacity: '100 slides',
      features: ['Crack-proof ABS plastic', 'PP material construction', 'Inventory sheet included', 'Secure storage design'],
      packaging: '12 pieces per box (144pcs in carton)',
      badge: '100 Slides'
    },
    {
      id: 'storage-50-with-hinge',
      category: 'medium-capacity',
      name: '50 Glass Slides Storage With Hinge',
      capacity: '50 slides',
      features: ['Easy-to-use open and close mechanisms', 'Crack-proof construction', 'Inventory sheet included'],
      packaging: '12 pieces per box (96pcs in carton)',
      badge: '50 Slides'
    },
    {
      id: 'storage-50-without-hinge',
      category: 'medium-capacity',
      name: '50 Glass Slides Storage Without Hinge',
      capacity: '50 slides',
      features: ['Crack-proof construction', 'Secure storage design', 'Inventory sheet included'],
      packaging: '12 pieces per box (96pcs in carton)',
      badge: '50 Slides'
    },
    {
      id: 'regular-slide-box',
      category: 'premium',
      name: 'Regular Slide Box',
      capacity: '25 slides',
      features: ['Made with hinges for easy opening', 'Color may differ while ordering', 'Premium quality construction'],
      packaging: 'Various packaging options available',
      badge: 'Premium'
    },
    {
      id: 'storage-25-with-hinge',
      category: 'medium-capacity',
      name: '25 Glass Slides Storage With Hinge',
      capacity: '25 slides',
      features: ['Easy-to-use hinge mechanism', 'Inventory sheet included', 'Compact design'],
      packaging: 'Standard packaging available',
      badge: '25 Slides'
    },
    {
      id: 'storage-12',
      category: 'small-capacity',
      name: '12 Glass Slides Storage',
      capacity: '12 slides',
      features: ['Compact storage solution', 'Secure design'],
      packaging: '12 pieces per box',
      badge: '12 Slides'
    },
    {
      id: 'storage-10',
      category: 'small-capacity',
      name: '10 Glass Slides Storage',
      capacity: '10 slides',
      features: ['Compact storage solution', 'Secure design'],
      packaging: '32 pieces per box',
      badge: '10 Slides'
    },
    {
      id: 'storage-6',
      category: 'small-capacity',
      name: '6 Glass Slides Storage',
      capacity: '6 slides',
      features: ['Ultra-compact design', 'Secure storage'],
      packaging: '32 pieces per box',
      badge: '6 Slides'
    },
    {
      id: 'storage-5',
      category: 'small-capacity',
      name: '5 Glass Slides Storage',
      capacity: '5 slides',
      features: ['Ultra-compact design', 'Secure storage'],
      packaging: '100 pieces per box',
      badge: '5 Slides'
    },
    {
      id: 'storage-2',
      category: 'individual',
      name: '2 Glass Slides Storage',
      capacity: '2 slides',
      features: ['Individual storage solution', 'Available in transparent and milky white'],
      packaging: 'High quantity per box',
      badge: '2 Slides'
    },
    {
      id: 'storage-1',
      category: 'individual',
      name: '1 Glass Slide Storage',
      capacity: '1 slide',
      features: ['Single slide storage', 'Available in transparent and milky white'],
      packaging: 'High quantity per box',
      badge: '1 Slide'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Storage Boxes', count: products.length },
    { id: 'large-capacity', name: 'Large Capacity (50-100)', count: products.filter(p => p.category === 'large-capacity').length },
    { id: 'medium-capacity', name: 'Medium Capacity (25-50)', count: products.filter(p => p.category === 'medium-capacity').length },
    { id: 'small-capacity', name: 'Small Capacity (5-12)', count: products.filter(p => p.category === 'small-capacity').length },
    { id: 'individual', name: 'Individual Storage (1-2)', count: products.filter(p => p.category === 'individual').length },
    { id: 'premium', name: 'Premium Collection', count: products.filter(p => p.category === 'premium').length }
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
            Microscope Plastic Slide Boxes
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-300">
            Our Microscope Glass Slide storage boxes are specially designed for long-term slide storage. 
            They are made of crack-proof ABS plastic, PP material and have easy-to-use open and close mechanisms. 
            We offer a wide range of slide boxes, starting from single-slide storage up to boxes that can hold 100 slides.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Crack-Proof ABS Plastic</span>
            </div>
            <div className="bg-white text-gray-800 px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ 1-100 Slides Capacity</span>
            </div>
            <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Long-Term Storage</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose Our Slide Storage Boxes?</h2>
            <div className="h-0.5 w-24 mx-auto bg-red-600"></div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="text-center p-6 group hover:shadow-lg rounded-lg transition-all">
              <div className="bg-gradient-to-br from-red-600 to-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Long-Term Storage</h3>
              <p className="text-gray-600">Specially designed for extended slide preservation</p>
            </div>
            
            <div className="text-center p-6 group hover:shadow-lg rounded-lg transition-all">
              <div className="bg-gradient-to-br from-red-600 to-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Crack-Proof Material</h3>
              <p className="text-gray-600">Made with durable ABS plastic and PP material</p>
            </div>
            
            <div className="text-center p-6 group hover:shadow-lg rounded-lg transition-all">
              <div className="bg-gradient-to-br from-red-600 to-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Easy Access</h3>
              <p className="text-gray-600">Easy-to-use open and close mechanisms</p>
            </div>

            <div className="text-center p-6 group hover:shadow-lg rounded-lg transition-all">
              <div className="bg-gradient-to-br from-red-600 to-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Wide Range</h3>
              <p className="text-gray-600">From single slide to 100 slides capacity</p>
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
                  <p className="text-gray-700">Made of crack-proof ABS plastic and PP material for maximum durability</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Easy-to-use open and close mechanisms for convenient access</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Inventory sheets included for convenient slide identification</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Available with and without hinge options for different preferences</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Multiple color options including transparent and milky white</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Specially designed for long-term slide storage and protection</p>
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
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Slide Storage Box Range</h2>
            <p className="text-lg max-w-2xl mx-auto text-gray-600">
              To cater to diverse laboratory requirements, we offer a comprehensive range of slide storage boxes from single slide to 100 slides capacity
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center mb-8 gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full font-medium transition-all transform hover:scale-105 text-sm ${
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
                    <div className="text-6xl">📦</div>
                  </div>
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                    {product.badge}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {product.name}
                  </h3>
                  
                  <div className="space-y-3 mb-4 bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Capacity:</span>
                      <span className="text-red-600 font-semibold">{product.capacity}</span>
                    </div>
                    
                    <div>
                      <span className="font-medium text-gray-700 block mb-2">Key Features:</span>
                      <div className="space-y-1">
                        {product.features.slice(0, 2).map((feature, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <div className="bg-green-500 text-white w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <span className="text-xs">✓</span>
                            </div>
                            <span className="text-gray-600 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="pt-2 border-t border-gray-200">
                      <span className="font-medium text-gray-700 block mb-1">Packaging:</span>
                      <span className="text-gray-600 text-sm">{product.packaging}</span>
                    </div>
                  </div>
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
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Packaging & Material Details</h2>
            <div className="h-0.5 w-24 mx-auto bg-red-600"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Material Construction</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Made of crack-proof ABS plastic for maximum durability</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Premium PP material construction for longevity</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Resistant to chemical damage and environmental factors</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Available in transparent and milky white colors</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Design Features</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="bg-blue-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">+</span>
                    </div>
                    <span className="text-gray-700">Easy-to-use open and close mechanisms</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-blue-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">+</span>
                    </div>
                    <span className="text-gray-700">Available with and without hinge options</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Inventory sheets included for slide identification</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Secure storage for long-term preservation</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Product Specifications Table */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Capacity & Packaging Summary</h3>
              <div className="overflow-x-auto">
                <table className="w-full bg-white rounded-lg shadow-md overflow-hidden">
                  <thead>
                    <tr className="bg-red-600 text-white">
                      <th className="text-left py-4 px-6 font-semibold">Storage Capacity</th>
                      <th className="text-left py-4 px-6 font-semibold">Hinge Option</th>
                      <th className="text-left py-4 px-6 font-semibold">Packaging</th>
                      <th className="text-left py-4 px-6 font-semibold">Material</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 text-gray-800 font-medium">100 Slides</td>
                      <td className="py-4 px-6 text-gray-600">With & Without</td>
                      <td className="py-4 px-6 text-gray-600">6-12 pieces per box</td>
                      <td className="py-4 px-6 text-gray-600">ABS Plastic, PP</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 text-gray-800 font-medium">50 Slides</td>
                      <td className="py-4 px-6 text-gray-600">With & Without</td>
                      <td className="py-4 px-6 text-gray-600">12 pieces per box</td>
                      <td className="py-4 px-6 text-gray-600">ABS Plastic, PP</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 text-gray-800 font-medium">25 Slides</td>
                      <td className="py-4 px-6 text-gray-600">With Hinge</td>
                      <td className="py-4 px-6 text-gray-600">Standard packaging</td>
                      <td className="py-4 px-6 text-gray-600">ABS Plastic, PP</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 text-gray-800 font-medium">5-12 Slides</td>
                      <td className="py-4 px-6 text-gray-600">Various</td>
                      <td className="py-4 px-6 text-gray-600">12-100 pieces per box</td>
                      <td className="py-4 px-6 text-gray-600">ABS Plastic, PP</td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 text-gray-800 font-medium">1-2 Slides</td>
                      <td className="py-4 px-6 text-gray-600">Basic Design</td>
                      <td className="py-4 px-6 text-gray-600">High quantity per box</td>
                      <td className="py-4 px-6 text-gray-600">Transparent/Milky White</td>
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