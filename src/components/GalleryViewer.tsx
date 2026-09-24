"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { VillaImage } from "@/types/villa";

interface GalleryViewerProps {
  images: VillaImage[];
  title: string;
}

export function GalleryViewer({ images, title }: GalleryViewerProps) {
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (fullscreenIndex === null) return;
    if (e.key === "Escape") {
      setFullscreenIndex(null);
    } else if (e.key === "ArrowRight") {
      setFullscreenIndex((prev) => (prev !== null ? (prev + 1) % images.length : 0));
    } else if (e.key === "ArrowLeft") {
      setFullscreenIndex((prev) =>
        prev !== null ? (prev - 1 + images.length) % images.length : 0
      );
    }
  }, [fullscreenIndex, images.length]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    if (fullscreenIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [fullscreenIndex, handleKeyDown]);

  return (
    <section aria-label="Villa photographic gallery" className="space-y-4">
      {/* Editorial Grid Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Hero image in gallery (span 8) */}
        {images[0] && (
          <div
            className="md:col-span-8 relative aspect-16/10 overflow-hidden bg-[#E8DECE] cursor-pointer group"
            onClick={() => setFullscreenIndex(0)}
          >
            <Image
              src={images[0].src}
              alt={images[0].alt}
              fill
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover transition-transform duration-700 group-hover:scale-102"
              priority
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="bg-[#F8F5EE]/90 text-[#252923] text-xs uppercase tracking-widest px-4 py-2 flex items-center">
                <Maximize2 className="w-3.5 h-3.5 mr-2" /> Expand Photograph
              </span>
            </div>
          </div>
        )}

        {/* Secondary stack (span 4) */}
        <div className="md:col-span-4 flex flex-col gap-4">
          {images.slice(1, 3).map((img, i) => (
            <div
              key={img.src + i}
              className="relative aspect-16/10 md:aspect-auto md:flex-1 overflow-hidden bg-[#E8DECE] cursor-pointer group"
              onClick={() => setFullscreenIndex(i + 1)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-[#F8F5EE]/90 text-[#252923] text-xs uppercase tracking-widest px-3 py-1.5 flex items-center">
                  <Maximize2 className="w-3 h-3 mr-1.5" /> View
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional thumbnails if more than 3 */}
      {images.length > 3 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.slice(3).map((img, i) => (
            <div
              key={img.src + (i + 3)}
              className="relative aspect-4/3 overflow-hidden bg-[#E8DECE] cursor-pointer group"
              onClick={() => setFullscreenIndex(i + 3)}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-[#F8F5EE]/90 text-[#252923] text-[10px] uppercase tracking-widest px-2.5 py-1">
                  View
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Fullscreen Accessible Lightbox */}
      {fullscreenIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen viewer: ${title}`}
          className="fixed inset-0 z-50 bg-[#252923]/95 flex flex-col justify-between p-4 sm:p-8"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between text-[#F8F5EE] border-b border-[#F8F5EE]/10 pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-sans-clean text-[#E8DECE]/70">
                {title} &bull; Image {fullscreenIndex + 1} of {images.length}
              </p>
              {images[fullscreenIndex].caption && (
                <p className="font-serif-display italic text-sm text-[#F8F5EE] mt-0.5">
                  {images[fullscreenIndex].caption}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setFullscreenIndex(null)}
              aria-label="Close fullscreen gallery"
              className="p-2 text-[#F8F5EE] hover:text-[#B9684C] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white transition-colors"
            >
              <X className="w-6 h-6 stroke-[1.5]" />
            </button>
          </div>

          {/* Central Image Canvas */}
          <div className="relative flex-1 my-4 flex items-center justify-center">
            <div className="relative w-full h-full max-h-[80vh]">
              <Image
                src={images[fullscreenIndex].src}
                alt={images[fullscreenIndex].alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            {/* Navigation Controls */}
            <button
              type="button"
              onClick={() =>
                setFullscreenIndex(
                  (fullscreenIndex - 1 + images.length) % images.length
                )
              }
              aria-label="Previous photograph"
              className="absolute left-2 sm:left-4 p-3 rounded-full bg-[#252923]/80 hover:bg-[#354237] text-[#F8F5EE] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={() =>
                setFullscreenIndex((fullscreenIndex + 1) % images.length)
              }
              aria-label="Next photograph"
              className="absolute right-2 sm:right-4 p-3 rounded-full bg-[#252923]/80 hover:bg-[#354237] text-[#F8F5EE] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Footer Bar with Attribution and Escape Hint */}
          <div className="flex items-center justify-between text-xs text-[#E8DECE]/60 pt-2 border-t border-[#F8F5EE]/10">
            <span>{images[fullscreenIndex].credit}</span>
            <span className="hidden sm:inline">Press Esc to return &bull; Arrow keys to navigate</span>
          </div>
        </div>
      )}
    </section>
  );
}
