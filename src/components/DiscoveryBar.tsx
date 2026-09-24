"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { REGIONS } from "@/data/villas";

export function DiscoveryBar({ className = "" }: { className?: string }) {
  const router = useRouter();
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [selectedGuests, setSelectedGuests] = useState<string>("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedRegion) params.set("region", selectedRegion);
    if (selectedGuests) params.set("guests", selectedGuests);

    const queryString = params.toString();
    router.push(`/stays${queryString ? `?${queryString}` : ""}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      role="search"
      aria-label="Filter stays by region and party size"
      className={`bg-[#F8F5EE] border border-[#E8DECE] shadow-sm p-4 sm:p-5 flex flex-col md:flex-row items-stretch md:items-center gap-4 ${className}`}
    >
      {/* Region Selector */}
      <div className="flex-1 min-w-[200px] border-b md:border-b-0 md:border-r border-[#E8DECE] pb-3 md:pb-0 md:pr-4">
        <label
          htmlFor="discovery-region"
          className="block text-[10px] uppercase tracking-[0.25em] text-[#6B7268] font-sans-clean mb-1"
        >
          Region
        </label>
        <select
          id="discovery-region"
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
          className="w-full bg-transparent text-sm text-[#252923] font-normal focus:outline-hidden focus:ring-0 cursor-pointer"
        >
          <option value="">All Sri Lankan Terrains</option>
          {REGIONS.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </select>
      </div>

      {/* Guest Count Selector */}
      <div className="flex-1 min-w-[160px] border-b md:border-b-0 md:border-r border-[#E8DECE] pb-3 md:pb-0 md:pr-4">
        <label
          htmlFor="discovery-guests"
          className="block text-[10px] uppercase tracking-[0.25em] text-[#6B7268] font-sans-clean mb-1"
        >
          Guests
        </label>
        <select
          id="discovery-guests"
          value={selectedGuests}
          onChange={(e) => setSelectedGuests(e.target.value)}
          className="w-full bg-transparent text-sm text-[#252923] font-normal focus:outline-hidden focus:ring-0 cursor-pointer"
        >
          <option value="">Any Capacity</option>
          <option value="2">Couples (2 guests)</option>
          <option value="4">Small Groups (4+ guests)</option>
          <option value="6">Full Residence (6+ guests)</option>
          <option value="8">Expansive Estates (8+ guests)</option>
        </select>
      </div>

      {/* Inquiry preference label notice */}
      <div className="hidden lg:block text-[11px] text-[#6B7268] px-2 max-w-[170px] leading-tight">
        *Dates are inquiry preferences selected on each stay
      </div>

      {/* Submit Action */}
      <button
        type="submit"
        className="inline-flex items-center justify-center bg-[#354237] hover:bg-[#252923] text-[#F8F5EE] px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-sans-clean transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#B9684C]"
      >
        <Search className="w-3.5 h-3.5 mr-2 stroke-[2]" />
        Find a stay
      </button>
    </form>
  );
}
