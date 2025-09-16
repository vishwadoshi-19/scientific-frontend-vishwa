"use client";
import React, { useState } from "react";

// Main Component
export default function TestTubesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const glassTestTubes = [
    { capacity: '3ml', dimensions: '10mm x 75mm' },
    { capacity: '5ml', dimensions: '12mm x 75mm' },
    { capacity: '7ml', dimensions: '12mm x 100mm' },
    { capacity: '10ml', dimensions: '15mm x 125mm' },
    { capacity: '15ml', dimensions: '15mm x 150mm' },
    { capacity: '25ml', dimensions: '18mm x 150mm' },
    { capacity: '50ml', dimensions: '25mm x 150mm' },
    { capacity: '100ml', dimensions: '25mm x 200mm' }
  ];

  const plasticTestTubes = [
    { capacity: '5ml', dimensions: '12mm x 75mm' },
    { capacity: '7ml', dimensions: '12mm x 100mm' }
  ];

  const categories = [
    { id: 'all', name: 'All Test Tubes', count: glassTestTubes.length + plasticTestTubes.length },
    { id: 'glass', name: 'Glass Test Tubes', count: glassTestTubes.length },
    { id: 'plastic', name: 'Ria Vials / Plastic', count: plasticTestTubes.length }
  ];

  const getFilteredProducts = () => {
    if (selectedCategory === 'glass') return glassTestTubes.map(tube => ({ ...tube, type: 'Glass' }));
    if (selectedCategory === 'plastic') return plasticTestTubes.map(tube => ({ ...tube, type: 'Plastic' }));
    return [
      ...glassTestTubes.map(tube => ({ ...tube, type: 'Glass' })),
      ...plasticTestTubes.map(tube => ({ ...tube, type: 'Plastic' }))
    ];
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white pt-32 pb-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Test Tubes
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-300">
            Our Laboratory test tubes are made of premium quality materials and have a durable finish. 
            They are specifically designed for carrying and containing precise quantities of chemicals 
            and ingredients used in experiments and testing.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Premium Quality Materials</span>
            </div>
            <div className="bg-white text-gray-800 px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Glass & Plastic Options</span>
            </div>
            <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Durable Finish</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Key Features</h2>
            <div className="h-0.5 w-24 mx-auto bg-red-600"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 shadow-inner">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <p className="text-gray-700">Made of premium quality materials for reliable performance</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <p className="text-gray-700">Durable finish for long-lasting laboratory use</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <p className="text-gray-700">Specifically designed for precise chemical handling</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <p className="text-gray-700">Available in both glass and plastic materials</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <p className="text-gray-700">Wide range of capacities from 3ml to 100ml</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <p className="text-gray-700">Perfect for experiments and testing applications</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Tables */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Complete Specifications</h2>
            <div className="h-0.5 w-24 mx-auto bg-red-600"></div>
          </div>

          <div className="max-w-6xl mx-auto space-y-8">
            {/* Glass Test Tubes Table */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Glass Test Tube Sizes</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-red-600 text-white">
                      <th className="text-left py-4 px-6 font-semibold">Capacity (ML)</th>
                      <th className="text-left py-4 px-6 font-semibold">Diameter X Height (MM)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {glassTestTubes.map((tube, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="py-4 px-6 text-gray-800 font-medium">{tube.capacity}</td>
                        <td className="py-4 px-6 text-gray-600">{tube.dimensions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Plastic Test Tubes Table */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Ria Vials / Plastic Test Tubes Sizes</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-green-600 text-white">
                      <th className="text-left py-4 px-6 font-semibold">Capacity (ML)</th>
                      <th className="text-left py-4 px-6 font-semibold">Diameter X Height (MM)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plasticTestTubes.map((tube, index) => (
                      <tr key={index} className="border-b hover:bg-gray-50">
                        <td className="py-4 px-6 text-gray-800 font-medium">{tube.capacity}</td>
                        <td className="py-4 px-6 text-gray-600">{tube.dimensions}</td>
                      </tr>
                    ))}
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