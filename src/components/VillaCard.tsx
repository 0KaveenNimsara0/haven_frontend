"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Bookmark, Users, BedDouble } from "lucide-react";
import { Villa } from "@/types/villa";
import { useSavedProperties } from "@/context/SavedPropertiesContext";

interface VillaCardProps {
  villa: Villa;
  priority?: boolean;
}

export function VillaCard({ villa, priority = false }: VillaCardProps) {
  const { isSaved, toggleSave } = useSavedProperties();
  const saved = isSaved(villa.id);

  return (
    <article className="group flex flex-col bg-[#F8F5EE] border border-[#E8DECE]/80 transition-shadow duration-300 hover:shadow-md">
      {/* Visual Header with Image & Bookmark */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#E8DECE]">
        <Image
          src={villa.coverImage.src}
          alt={villa.coverImage.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
        />
        {/* Subtle vignette gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Region / Environment Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-block bg-[#F8F5EE]/95 text-[#354237] text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 font-sans-clean font-medium border border-[#E8DECE]">
            {villa.environmentType}
          </span>
        </div>

        {/* Bookmark Action */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggleSave(villa.id);
          }}
          aria-label={saved ? `Remove ${villa.name} from saved` : `Save ${villa.name}`}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#F8F5EE]/90 hover:bg-[#F8F5EE] text-[#252923] transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#354237]"
        >
          <Bookmark
            className={`w-4 h-4 stroke-[1.5] ${
              saved ? "fill-[#B9684C] text-[#B9684C]" : "text-[#252923]"
            }`}
          />
        </button>

        {/* Location Label on Bottom Edge */}
        <div className="absolute bottom-3 left-4 right-4 z-10">
          <span className="text-[10px] tracking-[0.25em] uppercase text-[#F8F5EE] font-sans-clean drop-shadow-xs">
            {villa.locationLabel}
          </span>
        </div>
      </div>

      {/* Body Information */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-serif-display text-xl sm:text-2xl text-[#252923] group-hover:text-[#354237] transition-colors font-normal">
            <Link href={`/stays/${villa.slug}`} className="focus:outline-hidden">
              {villa.name}
            </Link>
          </h3>
          <p className="font-serif-display italic text-xs text-[#6B7268] mt-1 line-clamp-1">
            {villa.tagline}
          </p>
          <p className="text-xs text-[#252923]/80 font-light mt-3 line-clamp-2 leading-relaxed">
            {villa.shortDescription}
          </p>
        </div>

        {/* Spec Bar & Rates */}
        <div className="pt-4 border-t border-[#E8DECE] flex items-center justify-between text-xs">
          <div className="flex items-center space-x-4 text-[#6B7268]">
            <span className="flex items-center" title={`${villa.guestCapacity} guests`}>
              <Users className="w-3.5 h-3.5 mr-1 text-[#354237]" />
              {villa.guestCapacity}
            </span>
            <span className="flex items-center" title={`${villa.bedrooms} bedrooms`}>
              <BedDouble className="w-3.5 h-3.5 mr-1 text-[#354237]" />
              {villa.bedrooms} beds
            </span>
          </div>

          <div className="text-right">
            {villa.sampleNightlyRate ? (
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#6B7268] block -mb-0.5">
                  Sample rate
                </span>
                <span className="font-serif-display text-base text-[#252923]">
                  ${villa.sampleNightlyRate}
                </span>
                <span className="text-[10px] text-[#6B7268] font-light"> / night</span>
              </div>
            ) : (
              <span className="text-xs italic text-[#B9684C]">
                Request pricing
              </span>
            )}
          </div>
        </div>

        {/* Primary Action */}
        <Link
          href={`/stays/${villa.slug}`}
          className="block w-full text-center py-2.5 bg-transparent hover:bg-[#354237] hover:text-[#F8F5EE] border border-[#354237] text-xs uppercase tracking-[0.2em] font-sans-clean transition-colors duration-200"
        >
          View Sanctuary
        </Link>
      </div>
    </article>
  );
}
