"use client";
import React from "react";

// Main Component
export default function SlideTraysPage() {
  const products = [
    {
      id: 'carrying-tray',
      name: 'Slide Carrying Tray',
      packaging: '10 Slide Trays are packed in 1 Box',
      length: '30 cm',
      breadth: '20 cm',
      description: 'Designed for safe transportation and storage of microscope slides'
    },
    {
      id: 'drying-tray',
      name: 'Slide Drying Tray',
      packaging: '10 Slide Trays are packed in 1 Box',
      length: '30 cm',
      breadth: '10 cm',
      description: 'Ideal for drying and organizing microscope slides after preparation'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white pt-32 pb-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Slide Trays
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-300">
            Professional quality slide trays designed for safe handling, transportation, and storage of microscope slides. 
            Available in carrying and drying configurations to meet your laboratory needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Durable Construction</span>
            </div>
            <div className="bg-white text-gray-800 px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Safe Storage</span>
            </div>
            <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Professional Grade</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Slide Tray Collection</h2>
            <p className="text-lg max-w-2xl mx-auto text-gray-600">
              Choose from our range of slide trays designed for different laboratory applications
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    {product.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-6">
                    {product.description}
                  </p>

                  <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">Length:</span>
                      <span className="text-red-600 font-semibold">{product.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700">Breadth:</span>
                      <span className="text-red-600 font-semibold">{product.breadth}</span>
                    </div>
                    <div className="pt-2 border-t border-gray-200">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Packaging:</span> {product.packaging}
                      </p>
                    </div>
                  </div>

                  <button className="w-full mt-6 bg-gradient-to-r from-red-600 to-red-700 text-white py-3 px-4 rounded-lg font-medium hover:from-red-700 hover:to-red-800 transition-all transform hover:scale-105">
                    Get Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications Table */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Product Specifications</h2>
            <div className="h-0.5 w-24 mx-auto bg-red-600"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-red-600 text-white">
                      <th className="text-left py-4 px-6 font-semibold">Product Type</th>
                      <th className="text-left py-4 px-6 font-semibold">Length</th>
                      <th className="text-left py-4 px-6 font-semibold">Breadth</th>
                      <th className="text-left py-4 px-6 font-semibold">Packaging</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="py-4 px-6 text-gray-800 font-medium">Slide Carrying Tray</td>
                      <td className="py-4 px-6 text-gray-600">30 cm</td>
                      <td className="py-4 px-6 text-gray-600">20 cm</td>
                      <td className="py-4 px-6 text-gray-600">10 trays per box</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="py-4 px-6 text-gray-800 font-medium">Slide Drying Tray</td>
                      <td className="py-4 px-6 text-gray-600">30 cm</td>
                      <td className="py-4 px-6 text-gray-600">10 cm</td>
                      <td className="py-4 px-6 text-gray-600">10 trays per box</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Need Slide Trays?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Contact us for bulk orders and competitive pricing on our professional slide tray solutions
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold transition-all hover:bg-red-700 hover:shadow-lg transform hover:scale-105">
              Request Quote
            </button>
            <button className="bg-white text-gray-800 px-8 py-4 rounded-lg font-semibold transition-all hover:shadow-lg transform hover:scale-105">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}