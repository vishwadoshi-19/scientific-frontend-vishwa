"use client";
import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-secondary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              {/* Logo */}
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-primary rounded-sm relative">
                    <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full"></div>
                    <div className="absolute top-1 left-1 w-1 h-1 bg-primary rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-primary">PLAZA</span>
                <span className="text-xs text-neutral-dark -mt-1">INDUSTRIAL CORPORATION</span>
              </div>
            </div>
            <p className="text-neutral-dark mb-4 max-w-md">
              Leading provider of scientific and industrial equipment solutions. 
              Committed to delivering high-quality products and exceptional service.
            </p>
            <div className="text-sm text-neutral-dark">
              <p><strong>GSTIN:</strong> 07ADIPA8790N1ZZ</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-primary">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-neutral-dark hover:text-primary transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-neutral-dark hover:text-primary transition-colors duration-300">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-neutral-dark hover:text-primary transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-neutral-dark hover:text-primary transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-primary">Contact Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <span className="text-primary mt-1">📞</span>
                <div>
                  <p className="text-neutral-dark">+91 9810275616</p>
                  <p className="text-neutral-dark">+91 9811645616</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-primary mt-1">📍</span>
                <p className="text-neutral-dark">
                  36/21, Dilshad Garden Industrial Area,<br />
                  Delhi-110095
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-primary mt-1">✉️</span>
                <p className="text-neutral-dark">plazaindustrial77@gmail.com</p>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-primary mt-1">🌐</span>
                <a 
                  href="https://www.plazaindustrial.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-neutral-dark hover:text-primary transition-colors duration-300"
                >
                  www.plazaindustrial.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-neutral-dark/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-neutral-dark text-sm">
              © 2024 Plaza Industrial Corporation. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-neutral-dark hover:text-primary transition-colors duration-300 text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-neutral-dark hover:text-primary transition-colors duration-300 text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
