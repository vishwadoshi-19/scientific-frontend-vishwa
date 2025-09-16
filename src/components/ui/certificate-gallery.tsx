'use client';

import { useState, useEffect } from 'react';
import { X, Download, ChevronLeft, ChevronRight } from 'lucide-react';

interface Certificate {
  id: string;
  name: string;
  imageUrl: string;
  pdfUrl: string;
  description: string;
}

interface CertificateGalleryProps {
  certificates: Certificate[];
}

export default function CertificateGallery({ certificates }: CertificateGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (index: number) => {
    setSelectedIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const nextCertificate = () => {
    setSelectedIndex((prev) => (prev + 1) % certificates.length);
  };

  const prevCertificate = () => {
    setSelectedIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  const handleDownload = (certificate: Certificate) => {
    const link = document.createElement('a');
    link.href = certificate.pdfUrl;
    link.download = certificate.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isModalOpen) return;
      
      switch (e.key) {
        case 'Escape':
          closeModal();
          break;
        case 'ArrowLeft':
          prevCertificate();
          break;
        case 'ArrowRight':
          nextCertificate();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  return (
    <>
      {/* Certificate Gallery */}
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        {certificates.map((cert, index) => (
          <div 
            key={cert.id}
            className="bg-card rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-primary group overflow-hidden"
            onClick={() => openModal(index)}
          >
            {/* Certificate Preview */}
            <div className="aspect-[4/3] overflow-hidden bg-neutral relative border-2 border-gray-200">
              <img
                src={cert.imageUrl}
                alt={cert.name}
                className="w-full h-full group-hover:scale-105 transition-transform duration-300 object-cover object-top"
                style={{ 
                  display: 'block',
                  backgroundColor: '#ffffff',
                  minHeight: '200px'
                }}
                onError={(e) => {
                  console.error('Failed to load image:', cert.imageUrl);
                  const target = e.currentTarget;
                  target.style.backgroundColor = '#fee2e2';
                  target.style.display = 'flex';
                  target.style.alignItems = 'center';
                  target.style.justifyContent = 'center';
                  target.style.color = '#dc2626';
                  target.style.fontSize = '14px';
                  target.style.fontWeight = '500';
                  target.textContent = `Failed to load: ${cert.imageUrl}`;
                }}
                onLoad={() => {
                  console.log('Image loaded successfully:', cert.imageUrl);
                }}
              />
              {/* Overlay on hover */}
              {/* <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center pointer-events-none">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white bg-opacity-90 px-4 py-2 rounded-lg">
                  <span className="text-primary font-semibold">Click to View</span>
                </div>
              </div> */}
            </div>
            
            {/* Certificate Info */}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-card-foreground mb-2">{cert.name}</h3>
              <p className="text-neutral-dark mb-4">{cert.description}</p>
              {/* <div className="flex items-center justify-between">
                <span className="text-primary font-semibold group-hover:text-primary-dark transition-colors">
                  View Certificate →
                </span>
                <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">📋</span>
                </div>
              </div> */}
            </div>
          </div>
        ))}
      </div>

      {/* Full-Screen Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-95">
          {/* Header */}
          <div className="absolute top-0 left-0 right-0 z-10 bg-black bg-opacity-75 text-white p-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              {certificates[selectedIndex]?.name}
            </h3>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleDownload(certificates[selectedIndex])}
                className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors flex items-center space-x-2"
                title="Download Certificate"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors flex items-center space-x-2"
                title="Close"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>
          </div>

          {/* Certificate Display */}
          <div className="w-full h-full pt-16 flex items-center justify-center p-4">
            <div className="relative w-full h-full max-w-6xl max-h-full flex items-center justify-center">
              {/* Navigation Arrows */}
              {certificates.length > 1 && (
                <>
                  <button
                    onClick={prevCertificate}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-3 rounded-full transition-all z-20"
                    title="Previous Certificate"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextCertificate}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-3 rounded-full transition-all z-20"
                    title="Next Certificate"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              {/* Certificate Image */}
              <img
                src={certificates[selectedIndex]?.imageUrl || ''}
                alt={certificates[selectedIndex]?.name || ''}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              />
            </div>
          </div>

          {/* Pagination */}
          {certificates.length > 1 && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black bg-opacity-75 text-white px-4 py-2 rounded-full">
              <span className="text-sm">
                {selectedIndex + 1} / {certificates.length}
              </span>
            </div>
          )}
        </div>
      )}
    </>
  );
}
