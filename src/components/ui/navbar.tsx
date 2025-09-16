"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Menu, MenuItem, ProductItem } from "./navbar-menu";
import MobileMenu from "./mobile-menu";
import { Menu as MenuIcon, Linkedin, Facebook, Instagram } from "lucide-react";

const Navbar = () => {
  const [active, setActive] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="fixed top-2 inset-x-0 max-w-7xl mx-auto z-50 px-4">
      <Menu setActive={setActive}>
        {/* Logo - Left aligned */}
        <Link href="/" className="flex-shrink-0">
          <div className="flex items-center space-x-2">
            <div className="relative w-6 h-6 sm:w-8 sm:h-8">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-4 h-4 sm:w-6 sm:h-6 border-2 border-primary rounded-sm relative">
                  <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-secondary rounded-full"></div>
                  <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 sm:w-1 sm:h-1 bg-primary rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-lg lg:text-xl font-bold text-primary">
                SCIENTIFIC PLAZA
              </span>
            </div>
          </div>
        </Link>

        {/* Navigation Links - Center aligned */}
        <div className="hidden lg:flex flex-1 justify-center items-center space-x-8">
          <MenuItem setActive={setActive} active={active} item="Products">
            
            <div className="flex flex-row gap-4">
            <div className="flex flex-col space-y-4 text-sm">
            <ProductItem
              title="Microscope Glass Slides"
              description="Advanced laboratory instruments and equipment"
              href="/products/microscopic-glass-slides"
              src="/api/placeholder/140/70"
            />
            <ProductItem
              title="Concavity Slides"
              description="Software and tools for data processing"
              href="/products/concavity-slides"
              src="/api/placeholder/140/70"
            />
            <ProductItem
              title="Microscopic Plastic Side Boxes"
              description="Specialized research equipment"
              href="/products/microscopic-plastic-side-boxes"
              src="/api/placeholder/140/70"
            />
            
            </div>
            <div className="flex flex-col space-y-4 text-sm">
            
            <ProductItem
              title="Microscope Cover Glass"
              description="Precision measurement equipment"
              href="/products/microscope-cover-glass"
              src="/api/placeholder/140/70"
            />
            <ProductItem
              title="Test Tubes"
              description="Laboratory safety and protection"
              href="/products/test-tubes"
              src="/api/placeholder/140/70"
            />
            <ProductItem
              title="Slide Trays"
              description="Laboratory safety and protection"
              href="/products/slide-trays"
              src="/api/placeholder/140/70"
            />
            </div>
            </div>
          </MenuItem>

          <Link href="/about">
            <div className="text-base text-secondary transition-colors hover:text-primary duration-300">
              About Us
            </div>
          </Link>

          <Link href="/contact">
            <div className="text-base text-secondary transition-colors hover:text-primary duration-300">
              Contact Us
            </div>
          </Link>
        </div>

        {/* Social Icons - Right aligned */}
        <div className="hidden lg:flex items-center space-x-6">
          <a
            href="https://www.linkedin.com/company/plazaindustrialcorporation/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:text-primary transition-colors"
          >
            <Linkedin size={22} />
          </a>
          <a
            href="https://www.facebook.com/plazaindustrialcorporation"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:text-primary transition-colors"
          >
            <Facebook size={22} />
          </a>
          <a
            href="https://www.instagram.com/plazaindustrialcorporation/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:text-primary transition-colors"
          >
            <Instagram size={22} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="lg:hidden p-2 rounded-full hover:bg-neutral-dark/10 transition-colors"
        >
          <MenuIcon size={24} className="text-secondary" />
        </button>
      </Menu>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </div>
  );
};

export default Navbar;