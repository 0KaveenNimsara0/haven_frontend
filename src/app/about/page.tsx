import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-12 space-y-24">
      {/* Header */}
      <div className="border-b border-[#E8DECE] pb-8 space-y-3 max-w-3xl">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#B9684C] font-sans-clean font-medium block">
          Curatorial Thesis
        </span>
        <h1 className="font-serif-display text-4xl sm:text-6xl text-[#252923] font-normal">
          Somewhere worth slowing down.
        </h1>
        <p className="font-serif-display italic text-lg sm:text-xl text-[#6B7268]">
          An inquiry into Sri Lanka’s climatically responsive architecture and the luxury of quiet spaces.
        </p>
      </div>

      {/* Split Section: The Story & Landscape Image */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6 space-y-6 text-sm sm:text-base text-[#252923]/80 font-light leading-relaxed">
          <p>
            The island of Sri Lanka possesses a rare architectural rhythm shaped by its monsoonal cycles, indigenous building materials, and the enduring legacy of <em>Tropical Modernism</em>.
          </p>
          <p>
            Pioneered by visionaries like Geoffrey Bawa, Minnette de Silva, and Ulrik Plesner, this philosophy dissolves the boundary between inside and out. It favors open colonnades over sealed glass boxes, trade-wind cross-ventilation over refrigeration, and locally sourced stone, teak, and terracotta over imported glitz.
          </p>
          <p>
            HAVEN was created as an editorial concept project to explore how boutique hospitality discovery can feel as unhurried and tactile as the architecture itself. We intentionally avoid noisy promotional badges, flashing urgency timers, and crowded marketplace widgets.
          </p>
        </div>

        <div className="lg:col-span-6 relative aspect-4/3 overflow-hidden bg-[#E8DECE]">
          <Image
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
            alt="Courtyard lightwell and tropical greenery"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Three Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#E8DECE] pt-16" id="architecture">
        <div className="space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] text-[#354237] font-sans-clean font-medium block">
            01 &bull; Material Honesty
          </span>
          <h3 className="font-serif-display text-2xl text-[#252923]">
            Raw Granite & Earth
          </h3>
          <p className="text-xs sm:text-sm text-[#252923]/75 font-light leading-relaxed">
            Residences constructed with unbaked rammed earth, hand-chiseled granite blocks, and reclaimed Ceylon ironwood age gracefully under tropical sun and rain.
          </p>
        </div>

        <div className="space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] text-[#354237] font-sans-clean font-medium block">
            02 &bull; Passive Harmony
          </span>
          <h3 className="font-serif-display text-2xl text-[#252923]">
            Breeze Over Machinery
          </h3>
          <p className="text-xs sm:text-sm text-[#252923]/75 font-light leading-relaxed">
            High pitched ceilings, wide overhanging eaves, and courtyards that draw rising heat up and away, creating cool sanctuaries without constant mechanical humming.
          </p>
        </div>

        <div className="space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] text-[#354237] font-sans-clean font-medium block">
            03 &bull; Unhurried Living
          </span>
          <h3 className="font-serif-display text-2xl text-[#252923]">
            Time as True Luxury
          </h3>
          <p className="text-xs sm:text-sm text-[#252923]/75 font-light leading-relaxed">
            Spaces designed for slow mornings with single-estate Ceylon tea, long afternoon reading sessions on shaded verandahs, and listening to the evening cicadas.
          </p>
        </div>
      </div>

      {/* Licensing, Imagery & Attributions (As required by instructions) */}
      <div className="bg-[#E8DECE]/40 border border-[#E8DECE] p-8 sm:p-12 space-y-6" id="licensing">
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B7268] font-sans-clean">
            Ethical Demonstration Standards
          </span>
          <h2 className="font-serif-display text-2xl sm:text-3xl text-[#252923]">
            Imagery, Licensing & Concept Disclaimers
          </h2>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-[#252923]/80 font-light leading-relaxed">
          <p>
            <strong>Royalty-Free Imagery:</strong> All photographic assets utilized across HAVEN are freely licensed high-resolution architectural, nature, and interior photographs sourced via Unsplash. They are utilized solely to evoke the atmospheric visual mood of tropical modernism.
          </p>
          <p>
            <strong>Fictional Identity:</strong> The property names (e.g. <em>Villa Kalapuwa, Amuna Estate, Kurundu House</em>) and their descriptions are entirely fictional concept entities. They do not borrow from, copy, or purport to represent any real operating villa or commercial property in Sri Lanka.
          </p>
          <p>
            <strong>No Booking Engine or Commercial Affiliation:</strong> HAVEN does not act as an online travel agency (OTA), broker, or payment processor. No financial transactions take place, and no personal inquiry records are stored on remote servers.
          </p>
        </div>

        <div className="pt-4 border-t border-[#E8DECE] flex flex-wrap gap-4 text-xs text-[#354237]">
          <span>Typefaces: Newsreader (Google Fonts) &bull; Plus Jakarta Sans (Google Fonts)</span>
          <span>&bull;</span>
          <span>Icons: Lucide React</span>
          <span>&bull;</span>
          <span>Open Source: MIT License</span>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center space-y-4">
        <h3 className="font-serif-display text-2xl text-[#252923]">
          Ready to discover the collection?
        </h3>
        <Link
          href="/stays"
          className="inline-flex items-center bg-[#354237] hover:bg-[#252923] text-[#F8F5EE] px-8 py-3 text-xs uppercase tracking-[0.2em] font-sans-clean transition-colors"
        >
          View All Sanctuaries <ArrowRight className="w-3.5 h-3.5 ml-2" />
        </Link>
      </div>
    </div>
  );
}
