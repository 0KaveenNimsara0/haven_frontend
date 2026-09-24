"use client";

import React from "react";
import Link from "next/link";
import { SAMPLE_VILLAS } from "@/data/villas";
import { VillaCard } from "@/components/VillaCard";
import { useSavedProperties } from "@/context/SavedPropertiesContext";
import { Bookmark, Trash2, ArrowRight } from "lucide-react";

export default function SavedPage() {
  const { savedIds, clearSaved, savedCount } = useSavedProperties();

  const savedVillas = SAMPLE_VILLAS.filter((villa) =>
    savedIds.includes(villa.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 space-y-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#E8DECE] pb-8 gap-4">
        <div className="space-y-3">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#B9684C] font-sans-clean font-medium block">
            Personal Itinerary Shortlist
          </span>
          <h1 className="font-serif-display text-4xl sm:text-5xl text-[#252923]">
            Saved Sanctuaries
          </h1>
          <p className="text-sm sm:text-base text-[#252923]/70 font-light max-w-xl leading-relaxed">
            Your private shortlist is preserved in your local browser storage. Easily compare spaces or prepare your inquiry preferences.
          </p>
        </div>

        {savedCount > 0 && (
          <button
            type="button"
            onClick={clearSaved}
            className="self-start md:self-end flex items-center text-xs text-[#B9684C] hover:text-[#354237] transition-colors p-2"
          >
            <Trash2 className="w-3.5 h-3.5 mr-1.5" />
            Clear Shortlist ({savedCount})
          </button>
        )}
      </div>

      {/* Content Area */}
      {savedVillas.length > 0 ? (
        <div className="space-y-8">
          <div className="text-xs text-[#6B7268] flex items-center justify-between">
            <span>
              <strong className="text-[#252923]">{savedVillas.length}</strong>{" "}
              properties bookmarked on this device
            </span>
            <span className="italic">Stored in private browser memory</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedVillas.map((villa) => (
              <VillaCard key={villa.id} villa={villa} />
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-24 bg-[#E8DECE]/20 border border-dashed border-[#E8DECE] space-y-6">
          <Bookmark className="w-10 h-10 mx-auto text-[#6B7268]/60 stroke-[1.2]" />
          <div className="space-y-2">
            <h2 className="font-serif-display text-2xl sm:text-3xl text-[#252923]">
              Your shortlist is currently empty
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7268] max-w-md mx-auto leading-relaxed">
              As you browse the collection, tap the bookmark icon on any sanctuary to preserve it for inquiry or review.
            </p>
          </div>
          <div>
            <Link
              href="/stays"
              className="inline-flex items-center bg-[#354237] hover:bg-[#252923] text-[#F8F5EE] px-6 py-3 text-xs uppercase tracking-[0.2em] font-sans-clean transition-colors"
            >
              Explore Sanctuaries <ArrowRight className="w-3.5 h-3.5 ml-2" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
