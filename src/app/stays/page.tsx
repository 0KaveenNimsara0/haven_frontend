"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { SAMPLE_VILLAS, REGIONS, ALL_AMENITIES } from "@/data/villas";
import { VillaCard } from "@/components/VillaCard";
import { SlidersHorizontal, RotateCcw } from "lucide-react";

function StaysContent() {
  const searchParams = useSearchParams();
  const initialRegion = searchParams.get("region") || "";
  const initialGuests = searchParams.get("guests") || "";
  const initialEnvironment = searchParams.get("environment") || "";

  const [regionFilter, setRegionFilter] = useState<string>(initialRegion);
  const [guestsFilter, setGuestsFilter] = useState<string>(initialGuests);
  const [environmentFilter, setEnvironmentFilter] = useState<string>(initialEnvironment);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "capacity">("featured");

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const clearAllFilters = () => {
    setRegionFilter("");
    setGuestsFilter("");
    setEnvironmentFilter("");
    setSelectedAmenities([]);
    setSortBy("featured");
  };

  const hasActiveFilters =
    Boolean(regionFilter) ||
    Boolean(guestsFilter) ||
    Boolean(environmentFilter) ||
    selectedAmenities.length > 0 ||
    sortBy !== "featured";

  // Filter and sort listings
  const filteredVillas = useMemo(() => {
    return SAMPLE_VILLAS.filter((villa) => {
      // Region filter
      if (regionFilter && villa.region !== regionFilter) {
        return false;
      }
      // Environment filter
      if (environmentFilter && villa.environmentType !== environmentFilter) {
        return false;
      }
      // Guests capacity
      if (guestsFilter) {
        const minGuests = parseInt(guestsFilter, 10);
        if (!isNaN(minGuests) && villa.guestCapacity < minGuests) {
          return false;
        }
      }
      // Amenities filter
      if (selectedAmenities.length > 0) {
        const hasAllAmenities = selectedAmenities.every((amenity) =>
          villa.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") {
        return (a.sampleNightlyRate || 0) - (b.sampleNightlyRate || 0);
      }
      if (sortBy === "price-desc") {
        return (b.sampleNightlyRate || 0) - (a.sampleNightlyRate || 0);
      }
      if (sortBy === "capacity") {
        return b.guestCapacity - a.guestCapacity;
      }
      // Default: featured first
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [regionFilter, guestsFilter, environmentFilter, selectedAmenities, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 space-y-12">
      {/* Editorial Title & Introduction */}
      <div className="border-b border-[#E8DECE] pb-8 space-y-3">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#B9684C] font-sans-clean font-medium block">
          The Portfolio
        </span>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-[#252923]">
          All Stays & Sanctuaries
        </h1>
        <p className="text-sm sm:text-base text-[#252923]/70 font-light max-w-2xl leading-relaxed">
          Six demonstration residences designed in dialogue with Sri Lanka&apos;s diverse microclimates. Filter by terrain, party size, or architectural appointments.
        </p>
      </div>

      {/* Filter & Sort Controls Panel */}
      <div className="bg-[#E8DECE]/30 border border-[#E8DECE] p-6 space-y-6">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Region */}
            <div>
              <label
                htmlFor="stays-region"
                className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-1 font-sans-clean"
              >
                Region
              </label>
              <select
                id="stays-region"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="bg-[#F8F5EE] border border-[#E8DECE] px-3 py-1.5 text-xs text-[#252923] focus:border-[#354237] focus:outline-hidden"
              >
                <option value="">All Regions</option>
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            {/* Environment */}
            <div>
              <label
                htmlFor="stays-env"
                className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-1 font-sans-clean"
              >
                Terrain
              </label>
              <select
                id="stays-env"
                value={environmentFilter}
                onChange={(e) => setEnvironmentFilter(e.target.value)}
                className="bg-[#F8F5EE] border border-[#E8DECE] px-3 py-1.5 text-xs text-[#252923] focus:border-[#354237] focus:outline-hidden"
              >
                <option value="">All Terrains</option>
                <option value="Coast">Coast</option>
                <option value="Hills">Hills</option>
                <option value="Countryside">Countryside</option>
              </select>
            </div>

            {/* Guests */}
            <div>
              <label
                htmlFor="stays-guests"
                className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-1 font-sans-clean"
              >
                Min Guests
              </label>
              <select
                id="stays-guests"
                value={guestsFilter}
                onChange={(e) => setGuestsFilter(e.target.value)}
                className="bg-[#F8F5EE] border border-[#E8DECE] px-3 py-1.5 text-xs text-[#252923] focus:border-[#354237] focus:outline-hidden"
              >
                <option value="">Any Size</option>
                <option value="2">2+ Guests</option>
                <option value="4">4+ Guests</option>
                <option value="6">6+ Guests</option>
                <option value="8">8+ Guests</option>
              </select>
            </div>
          </div>

          {/* Sort By & Clear */}
          <div className="flex items-center gap-4 pt-2 lg:pt-0">
            <div>
              <label
                htmlFor="stays-sort"
                className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-1 font-sans-clean"
              >
                Sort By
              </label>
              <select
                id="stays-sort"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as "featured" | "price-asc" | "price-desc" | "capacity"
                  )
                }
                className="bg-[#F8F5EE] border border-[#E8DECE] px-3 py-1.5 text-xs text-[#252923] focus:border-[#354237] focus:outline-hidden"
              >
                <option value="featured">Curator Priority</option>
                <option value="price-asc">Sample Rate: Low to High</option>
                <option value="price-desc">Sample Rate: High to Low</option>
                <option value="capacity">Guest Capacity</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="self-end pb-2 flex items-center text-xs text-[#B9684C] hover:text-[#354237] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 mr-1" />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Amenity Pills */}
        <div className="pt-2 border-t border-[#E8DECE]/60">
          <span className="block text-[10px] uppercase tracking-widest text-[#6B7268] mb-2 font-sans-clean">
            Filter by Key Amenities
          </span>
          <div className="flex flex-wrap gap-2">
            {ALL_AMENITIES.map((amenity) => {
              const selected = selectedAmenities.includes(amenity);
              return (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleAmenity(amenity)}
                  className={`text-xs px-3 py-1 border transition-colors ${
                    selected
                      ? "bg-[#354237] text-[#F8F5EE] border-[#354237]"
                      : "bg-[#F8F5EE] text-[#252923] border-[#E8DECE] hover:border-[#354237]"
                  }`}
                >
                  {amenity}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Count & Current Active Filters Summary */}
      <div className="flex items-center justify-between text-xs text-[#6B7268] border-b border-[#E8DECE] pb-3">
        <span>
          Showing <strong className="text-[#252923]">{filteredVillas.length}</strong> of{" "}
          {SAMPLE_VILLAS.length} sanctuaries
        </span>
        {hasActiveFilters && (
          <span className="italic">Filters applied</span>
        )}
      </div>

      {/* Grid of Results or Empty State */}
      {filteredVillas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVillas.map((villa) => (
            <VillaCard key={villa.id} villa={villa} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-[#E8DECE]/20 border border-dashed border-[#E8DECE] space-y-4">
          <SlidersHorizontal className="w-8 h-8 mx-auto text-[#6B7268] stroke-[1.2]" />
          <h3 className="font-serif-display text-2xl text-[#252923]">
            No matching stays found
          </h3>
          <p className="text-xs text-[#6B7268] max-w-sm mx-auto">
            Try adjusting your region, reducing party size, or removing amenity filters.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="inline-block mt-2 bg-[#354237] text-[#F8F5EE] px-5 py-2.5 text-xs uppercase tracking-widest"
          >
            Reset all filters
          </button>
        </div>
      )}
    </div>
  );
}

export default function StaysPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-20 text-center text-xs">Loading collection...</div>}>
      <StaysContent />
    </Suspense>
  );
}
