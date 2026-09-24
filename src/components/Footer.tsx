import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#354237] text-[#F8F5EE] border-t border-[#354237] pt-16 pb-12 mt-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F8F5EE]/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-serif-display text-3xl tracking-[0.2em] font-normal text-[#F8F5EE] block">
              HAVEN
            </span>
            <p className="font-serif-display italic text-lg text-[#E8DECE]/90">
              “{siteConfig.brandTagline}”
            </p>
            <p className="text-sm text-[#E8DECE]/70 font-light max-w-md leading-relaxed">
              An independent editorial curation celebrating the unhurried architectural residences of Sri Lanka. From south coast lagoon pavilions to mist-hung highland tea ridges.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#E8DECE] font-sans-clean font-medium">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-[#F8F5EE]/80 font-light">
              <li>
                <Link href="/stays" className="hover:text-[#E8DECE] transition-colors">
                  All Stays & Sanctuaries
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-[#E8DECE] transition-colors">
                  Curated Collections
                </Link>
              </li>
              <li>
                <Link href="/saved" className="hover:text-[#E8DECE] transition-colors">
                  Your Shortlist
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#E8DECE] transition-colors">
                  Editorial Philosophy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#E8DECE] transition-colors">
                  Inquiries & Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details & Concept Disclaimer */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#E8DECE] font-sans-clean font-medium">
              Dialogue
            </h4>
            <div className="space-y-2 text-sm text-[#F8F5EE]/80 font-light">
              {siteConfig.email && (
                <p>
                  <span className="text-[#E8DECE]/60 block text-xs">Curatorial Desk:</span>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="hover:text-[#E8DECE] underline underline-offset-4 transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </p>
              )}
              {siteConfig.officeLocation && (
                <p>
                  <span className="text-[#E8DECE]/60 block text-xs">Locales:</span>
                  <span>{siteConfig.officeLocation}</span>
                </p>
              )}
              {siteConfig.repositoryUrl && (
                <div className="pt-2">
                  <a
                    href={siteConfig.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center text-xs tracking-wider uppercase text-[#E8DECE] hover:text-white transition-colors"
                  >
                    View Source Repository <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Attribution & Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E8DECE]/60 font-light">
          <p>
            &copy; {new Date().getFullYear()} HAVEN. Open-source demonstration concept. Fictional listings.
          </p>
          <div className="flex items-center space-x-6">
            <Link href="/about#licensing" className="hover:text-[#F8F5EE] transition-colors">
              Imagery & Attributions
            </Link>
            <Link href="/about#architecture" className="hover:text-[#F8F5EE] transition-colors">
              Tropical Modernism
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
