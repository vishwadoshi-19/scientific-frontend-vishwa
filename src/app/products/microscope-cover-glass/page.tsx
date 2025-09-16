"use client";
import React, { useState } from "react";

// Main Component
export default function MicroscopeCoverGlassesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products = [
    {
      id: 'isi-certified',
      category: 'certified',
      name: 'ISI Certified Coverslips',
      subtitle: 'As per IS 3099 (Part 1)',
      sizes: ['18mm×18mm', '22mm×22mm', '22mm×30mm', '22mm×40mm', '22mm×50mm'],
      thickness: 'No. 1 (0.13mm - 0.16mm)',
      packaging: '10gm per packet, 20 packets per box',
      badge: 'ISI Certified'
    },
    {
      id: 'english-special-super-deluxe-small',
      category: 'english',
      name: 'English Glass - Special Super Deluxe',
      sizes: ['18mm×18mm', '19mm×19mm', '22mm×22mm'],
      thickness: 'No. 1 (0.13mm - 0.16mm)',
      packaging: '10gm per packet, 20 packets per box',
      badge: 'English Glass'
    },
    {
      id: 'english-special-super-deluxe-large',
      category: 'english',
      name: 'English Glass - Special Super Deluxe',
      sizes: ['22mm×30mm', '22mm×40mm', '22mm×50mm'],
      thickness: 'No. 1 (0.13mm - 0.16mm)',
      packaging: '10gm per packet, 20 packets per box',
      badge: 'English Glass'
    },
    {
      id: 'english-special-super-deluxe-xl',
      category: 'english',
      name: 'English Glass - Special Super Deluxe',
      sizes: ['22mm×60mm', '24mm×40mm', '24mm×50mm', '24mm×60mm'],
      thickness: 'No. 1 (0.13mm - 0.16mm)',
      packaging: '10gm per packet, 20 packets per box',
      badge: 'English Glass'
    },
    {
      id: 'indian-deluxe',
      category: 'indian',
      name: 'Indian Glass - Deluxe',
      sizes: ['18mm×18mm', '19mm×19mm', '22mm×22mm'],
      thickness: 'No. 1 (Approx)',
      packaging: '10gm per packet, 20 packets per box',
      badge: 'Indian Glass'
    },
    {
      id: 'indian-super',
      category: 'indian',
      name: 'Indian Glass - Super',
      sizes: ['18mm×18mm', '19mm×19mm', '22mm×22mm'],
      thickness: 'No. 1 (Approx)',
      packaging: '5gm per packet, 20 packets per box',
      badge: 'Indian Glass'
    },
    {
      id: 'indian-rectangular-small',
      category: 'indian',
      name: 'Indian Glass - Rectangular',
      sizes: ['22mm×30mm', '22mm×40mm', '22mm×50mm'],
      thickness: 'No. 1 (Approx)',
      packaging: '10gm per packet, 20 packets per box',
      badge: 'Indian Glass'
    },
    {
      id: 'indian-rectangular-large',
      category: 'indian',
      name: 'Indian Glass - Rectangular',
      sizes: ['22mm×60mm', '24mm×40mm', '24mm×50mm', '24mm×60mm'],
      thickness: 'No. 1 (Approx)',
      packaging: '10gm per packet, 20 packets per box',
      badge: 'Indian Glass'
    },
    {
      id: 'indian-round',
      category: 'indian',
      name: 'Indian Glass - Round',
      sizes: ['18mm Round', '22mm Round'],
      thickness: 'No. 1 (Approx)',
      packaging: '10gm per packet, 20 packets per box',
      badge: 'Round Shape'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products', count: products.length },
    { id: 'certified', name: 'ISI Certified', count: products.filter(p => p.category === 'certified').length },
    { id: 'english', name: 'English Glass', count: products.filter(p => p.category === 'english').length },
    { id: 'indian', name: 'Indian Glass', count: products.filter(p => p.category === 'indian').length }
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
            Microscope Cover Glasses
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-300">
            High-quality coverslips designed for maintaining solid specimens in a flattened state and liquid samples 
            in a uniformly thin layer. Ensuring optimal focus while safeguarding against dust and inadvertent disturbance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ ISI Certified</span>
            </div>
            <div className="bg-white text-gray-800 px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Multiple Sizes</span>
            </div>
            <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Premium Quality</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose Our Cover Glasses?</h2>
            <div className="h-0.5 w-24 mx-auto bg-red-600"></div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="text-center p-6 group hover:shadow-lg rounded-lg transition-all">
              <div className="bg-gradient-to-br from-red-600 to-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Superior Protection</h3>
              <p className="text-gray-600">Secure specimen holding with dust protection</p>
            </div>
            
            <div className="text-center p-6 group hover:shadow-lg rounded-lg transition-all">
              <div className="bg-gradient-to-br from-red-600 to-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Optimal Focus</h3>
              <p className="text-gray-600">Ensures clear imaging and optimal focus</p>
            </div>
            
            <div className="text-center p-6 group hover:shadow-lg rounded-lg transition-all">
              <div className="bg-gradient-to-br from-red-600 to-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Controlled Conditions</h3>
              <p className="text-gray-600">Meticulous packaging under controlled conditions</p>
            </div>

            <div className="text-center p-6 group hover:shadow-lg rounded-lg transition-all">
              <div className="bg-gradient-to-br from-red-600 to-red-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 7H7v6h6V7z"/>
                  <path fillRule="evenodd" d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Diverse Range</h3>
              <p className="text-gray-600">Wide range of sizes and qualities available</p>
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
                  <p className="text-gray-700">Serves the crucial purpose of maintaining solid specimens in a flattened state</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Keeps liquid samples in a uniformly thin layer</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Securely holds specimens in place for examination</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Ensures optimal focus while safeguarding against dust</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Prevents inadvertent disturbance during examination</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs">✓</span>
                  </div>
                  <p className="text-gray-700">Available in both English and Indian glass varieties</p>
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
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Cover Glass Range</h2>
            <p className="text-lg max-w-2xl mx-auto text-gray-600">
              To cater to the diverse requirements of our customers, we offer a wide range of sizes and qualities for our coverslips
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
                    <div className="text-6xl">🔍</div>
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

                  <div className="space-y-3 mb-4 bg-gray-50 p-4 rounded-lg">
                    <div>
                      <span className="font-medium text-gray-700 block mb-2">Available Sizes:</span>
                      <div className="flex flex-wrap gap-1">
                        {product.sizes.map((size, index) => (
                          <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                            {size}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Thickness:</span>
                      <span className="text-gray-600">{product.thickness}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-gray-700">Packaging:</span>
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
                    <span className="text-gray-700">Packed in plastic packets for convenience and protection</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">20 packets are further enclosed in a laminated folding box</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Thoughtfully packaged under controlled conditions</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Maintains integrity and quality during storage</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Special Options</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="bg-blue-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">+</span>
                    </div>
                    <span className="text-gray-700">100 pieces per box pack available for every size</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-blue-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">+</span>
                    </div>
                    <span className="text-gray-700">Available upon request for bulk requirements</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Both English and Indian glass varieties available</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-gray-700">Round coverslips available in select sizes</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Product Specifications Table */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Product Specifications Summary</h3>
              <div className="overflow-x-auto">
                <table className="w-full bg-white rounded-lg shadow-md overflow-hidden">
                  <thead>
                    <tr className="bg-red-600 text-white">
                      <th className="text-left py-4 px-6 font-semibold">Glass Type</th>
                      <th className="text-left py-4 px-6 font-semibold">Thickness</th>
                      <th className="text-left py-4 px-6 font-semibold">Packaging</th>
                      <th className="text-left py-4 px-6 font-semibold">Box Contents</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 text-gray-800 font-medium">ISI Certified</td>
                      <td className="py-4 px-6 text-gray-600">No. 1 (0.13-0.16mm)</td>
                      <td className="py-4 px-6 text-gray-600">10gm per packet</td>
                      <td className="py-4 px-6 text-gray-600">20 packets</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 text-gray-800 font-medium">English Glass</td>
                      <td className="py-4 px-6 text-gray-600">No. 1 (0.13-0.16mm)</td>
                      <td className="py-4 px-6 text-gray-600">10gm per packet</td>
                      <td className="py-4 px-6 text-gray-600">20 packets</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 text-gray-800 font-medium">Indian Glass - Deluxe</td>
                      <td className="py-4 px-6 text-gray-600">No. 1 (Approx)</td>
                      <td className="py-4 px-6 text-gray-600">10gm per packet</td>
                      <td className="py-4 px-6 text-gray-600">20 packets</td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 text-gray-800 font-medium">Indian Glass - Super</td>
                      <td className="py-4 px-6 text-gray-600">No. 1 (Approx)</td>
                      <td className="py-4 px-6 text-gray-600">5gm per packet</td>
                      <td className="py-4 px-6 text-gray-600">20 packets</td>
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