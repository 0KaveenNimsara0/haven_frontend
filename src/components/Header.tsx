"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Menu, X } from "lucide-react";
import { useSavedProperties } from "@/context/SavedPropertiesContext";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { savedCount } = useSavedProperties();

  const navLinks = [
    { label: "Stays", href: "/stays" },
    { label: "Collections", href: "/collections" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F8F5EE]/95 backdrop-blur-xs border-b border-[#E8DECE]/80 transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 h-20 flex items-center justify-between">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="group flex flex-col items-start focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#354237]"
          aria-label="HAVEN — Boutique Villa Discovery Sri Lanka"
        >
          <span className="font-serif-display text-2xl sm:text-3xl tracking-[0.2em] font-normal text-[#252923] group-hover:text-[#354237] transition-colors">
            HAVEN
          </span>
          <span className="text-[9px] uppercase tracking-[0.3em] text-[#6B7268] -mt-1 font-sans-clean">
            Sri Lanka
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-10 text-sm tracking-widest uppercase font-sans-clean font-light text-[#252923]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 hover:text-[#B9684C] transition-colors ${
                  isActive ? "text-[#354237] font-normal" : "text-[#252923]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#B9684C]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Saved Items & Mobile Menu Trigger */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          <Link
            href="/saved"
            aria-label={`Saved properties: ${savedCount} items`}
            className="flex items-center space-x-2 text-[#252923] hover:text-[#B9684C] transition-colors p-2 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#354237]"
          >
            <Bookmark className="w-4 h-4 stroke-[1.5]" />
            <span className="hidden sm:inline text-xs uppercase tracking-widest font-sans-clean">
              Saved
            </span>
            {savedCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#B9684C] text-[#F8F5EE] text-[10px] flex items-center justify-center font-medium">
                {savedCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#252923] hover:text-[#354237] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#354237]"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 stroke-[1.5]" /> : <Menu className="w-6 h-6 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E8DECE] bg-[#F8F5EE] px-6 py-6 space-y-4">
          <nav className="flex flex-col space-y-4 text-base uppercase tracking-widest font-sans-clean">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#252923] hover:text-[#B9684C] py-2 border-b border-[#E8DECE]/50 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/saved"
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#252923] hover:text-[#B9684C] py-2 flex items-center justify-between"
            >
              <span>Saved Properties</span>
              {savedCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#B9684C] text-[#F8F5EE] text-xs flex items-center justify-center font-medium">
                  {savedCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
