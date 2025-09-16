"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50" 
        onClick={onClose}
      />
      
      {/* Menu Panel */}
      <div className="absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-neutral shadow-xl">
        <div className="flex items-center justify-between p-4 border-b border-neutral-dark/20">
          <div className="flex items-center space-x-2">
            <div className="relative w-6 h-6">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-primary rounded-sm relative">
                  <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-secondary rounded-full"></div>
                  <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-primary rounded-full"></div>
                </div>
              </div>
            </div>
            <span className="text-lg font-bold text-primary">SCIENTIFIC PLAZA</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-dark/10 transition-colors"
          >
            <X size={24} className="text-secondary" />
          </button>
        </div>
        
        <nav className="p-4 space-y-3">
          <Link 
            href="/" 
            onClick={onClose}
            className="block text-secondary hover:text-primary transition-colors py-2"
          >
            Home
          </Link>
          
          <div>
            <div className="text-secondary font-medium py-2">Products</div>
            <div className="pl-4 flex flex-col space-y-2">
              <Link href="/products/microscopic-glass-slides">
                Microscope Glass Slides
              </Link>
              <Link href="/products/concavity-slides">
                Concavity Slides
              </Link>
              <Link href="/products/microscopic-plastic-side-boxes">
                Microscopic Plastic Side Boxes
              </Link>
              <Link href="/products/microscope-cover-glass">
                Microscope Cover Glass
              </Link>
              <Link href="/products/test-tubes">
                Test Tubes
              </Link>
              <Link href="/products/slide-trays">
                Slide Trays
              </Link>
            </div>
          </div>
          
          <Link 
            href="/about" 
            onClick={onClose}
            className="block text-secondary hover:text-primary transition-colors py-2"
          >
            About Us
          </Link>
          
          <Link 
            href="/contact" 
            onClick={onClose}
            className="block text-secondary hover:text-primary transition-colors py-2"
          >
            Contact Us
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default MobileMenu;
