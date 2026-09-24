import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS, SAMPLE_VILLAS } from "@/data/villas";
import { VillaCard } from "@/components/VillaCard";

export default function CollectionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 space-y-24">
      {/* Page Header */}
      <div className="border-b border-[#E8DECE] pb-8 space-y-3">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#B9684C] font-sans-clean font-medium block">
          Curated Groupings
        </span>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-[#252923]">
          Curated Collections
        </h1>
        <p className="text-sm sm:text-base text-[#252923]/70 font-light max-w-2xl leading-relaxed">
          Editorial selections organized by architectural intent, surrounding geography, and party requirements.
        </p>
      </div>

      {/* Collections Series */}
      <div className="space-y-28">
        {COLLECTIONS.map((collection, index) => {
          const matchingVillas = SAMPLE_VILLAS.filter((v) =>
            v.collections.includes(collection.slug)
          );

          return (
            <section
              key={collection.slug}
              id={collection.slug}
              className="space-y-10 scroll-mt-28"
            >
              {/* Collection Header Banner */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#E8DECE]/30 border border-[#E8DECE] overflow-hidden">
                <div className="lg:col-span-5 relative aspect-16/10 lg:aspect-auto lg:h-full min-h-[260px] bg-[#E8DECE]">
                  <Image
                    src={collection.coverImage}
                    alt={collection.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-10 space-y-4">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#B9684C] font-sans-clean font-medium">
                    Series 0{index + 1}
                  </span>
                  <h2 className="font-serif-display text-3xl sm:text-4xl text-[#252923]">
                    {collection.title}
                  </h2>
                  <p className="font-serif-display italic text-base text-[#6B7268]">
                    {collection.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#252923]/80 font-light leading-relaxed">
                    {collection.description}
                  </p>

                  <div className="pt-3 border-t border-[#E8DECE] text-xs text-[#6B7268] italic">
                    <strong className="font-normal not-italic uppercase tracking-wider text-[10px] block mb-1">
                      Curator’s Perspective:
                    </strong>
                    {collection.curatorNote}
                  </div>
                </div>
              </div>

              {/* Matching Stays in Collection */}
              <div>
                <div className="flex items-baseline justify-between mb-6 pb-2 border-b border-[#E8DECE]">
                  <h3 className="text-xs uppercase tracking-[0.2em] font-sans-clean text-[#354237]">
                    Selected Properties ({matchingVillas.length})
                  </h3>
                  <Link
                    href={`/stays`}
                    className="text-xs text-[#B9684C] hover:text-[#354237] transition-colors flex items-center"
                  >
                    View in main catalog <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {matchingVillas.map((villa) => (
                    <VillaCard key={villa.id} villa={villa} />
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
