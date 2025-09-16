"use client";
import React from "react";

// Main Component
export default function ConcavitySlidesSimplePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 text-white pt-32 pb-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Concavity Slides
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-300">
            Polished spherical concavities manufactured from the best glass sheets, for microscope use, 
            and ground polished edges, are clean and ready for use.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Premium Glass Sheets</span>
            </div>
            <div className="bg-white text-gray-800 px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ 1-12 Hole Configurations</span>
            </div>
            <div className="bg-red-600 text-white px-6 py-3 rounded-full shadow-lg">
              <span className="font-semibold">✓ Clean & Ready to Use</span>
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
                    <p className="text-gray-700">Manufactured from premium quality glass sheets</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <p className="text-gray-700">Polished spherical concavities for precise examination</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <p className="text-gray-700">Ground polished edges for safe handling</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <p className="text-gray-700">Clean and ready for immediate use</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <p className="text-gray-700">Two size formats: standard and large format</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-red-600 text-white w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs">✓</span>
                    </div>
                    <p className="text-gray-700">Multiple hole configurations for different applications</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Table */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Complete Specifications</h2>
            <div className="h-0.5 w-24 mx-auto bg-red-600"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-red-600 text-white">
                      <th className="text-left py-4 px-6 font-semibold">Configuration</th>
                      <th className="text-left py-4 px-6 font-semibold">Size (mm)</th>
                      <th className="text-left py-4 px-6 font-semibold">Thickness</th>
                      <th className="text-left py-4 px-6 font-semibold">Packaging</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="py-4 px-6 text-gray-800 font-medium">One-Hole</td>
                      <td className="py-4 px-6 text-gray-600">75 x 25 (+/-1)</td>
                      <td className="py-4 px-6 text-gray-600">1.35mm (+/-0.1)</td>
                      <td className="py-4 px-6 text-gray-600">10 pieces/box</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="py-4 px-6 text-gray-800 font-medium">Two-Hole</td>
                      <td className="py-4 px-6 text-gray-600">75 x 25 (+/-1)</td>
                      <td className="py-4 px-6 text-gray-600">1.35mm (+/-0.1)</td>
                      <td className="py-4 px-6 text-gray-600">10 pieces/box</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="py-4 px-6 text-gray-800 font-medium">Three-Hole</td>
                      <td className="py-4 px-6 text-gray-600">75 x 25 (+/-1)</td>
                      <td className="py-4 px-6 text-gray-600">1.35mm (+/-0.1)</td>
                      <td className="py-4 px-6 text-gray-600">10 pieces/box</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="py-4 px-6 text-gray-800 font-medium">Four-Hole</td>
                      <td className="py-4 px-6 text-gray-600">80 x 65 (Approx)</td>
                      <td className="py-4 px-6 text-gray-600">3.5mm (Approx)</td>
                      <td className="py-4 px-6 text-gray-600">Individual</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-50">
                      <td className="py-4 px-6 text-gray-800 font-medium">Six-Hole</td>
                      <td className="py-4 px-6 text-gray-600">80 x 65 (Approx)</td>
                      <td className="py-4 px-6 text-gray-600">3.5mm (Approx)</td>
                      <td className="py-4 px-6 text-gray-600">Individual</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="py-4 px-6 text-gray-800 font-medium">Twelve-Hole</td>
                      <td className="py-4 px-6 text-gray-600">80 x 65 (Approx)</td>
                      <td className="py-4 px-6 text-gray-600">3.5mm (Approx)</td>
                      <td className="py-4 px-6 text-gray-600">Individual</td>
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