import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SAMPLE_VILLAS } from "@/data/villas";
import { DiscoveryBar } from "@/components/DiscoveryBar";
import { VillaCard } from "@/components/VillaCard";

export default function HomePage() {
  const featuredVillas = SAMPLE_VILLAS.filter((v) => v.isFeatured);
  const spotlightVilla = SAMPLE_VILLAS.find((v) => v.id === "haven-02") || SAMPLE_VILLAS[0];

  return (
    <div className="space-y-24 sm:space-y-32">
      {/* 1. Split Editorial Hero */}
      <section className="relative pt-6 sm:pt-12 px-6 sm:px-8 max-w-7xl mx-auto">
        {/* Top split typography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-baseline mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#B9684C] font-sans-clean font-medium block mb-3">
              Curated Sri Lankan Sanctuaries
            </span>
            <h1 className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-normal leading-[1.08] text-[#252923]">
              Find your <br />
              <span className="italic">quiet corner.</span>
            </h1>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <p className="text-base sm:text-lg text-[#252923]/80 font-light leading-relaxed">
              An unhurried discovery of private architecture across Ceylon. From lagoon pavilions cradled by cinnamon bark to stone manors perched in highland mist.
            </p>
            <div>
              <Link
                href="/stays"
                className="inline-flex items-center text-xs uppercase tracking-[0.25em] text-[#354237] hover:text-[#B9684C] font-sans-clean font-medium pb-1 border-b border-[#354237] hover:border-[#B9684C] transition-colors"
              >
                Explore the collection <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>

        {/* Hero Staggered Photography Composition */}
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-end">
            {/* Main Landscape Hero Image */}
            <div className="lg:col-span-8 relative aspect-16/10 sm:aspect-16/9 overflow-hidden bg-[#E8DECE]">
              <Image
                src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1800&q=80"
                alt="Tropical modernism pavilion with reflecting pool and coconut palms"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6 z-10 hidden sm:block">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#F8F5EE] font-sans-clean">
                  Villa Kalapuwa &bull; Talpe Lagoon
                </span>
              </div>
            </div>

            {/* Offset Vertical Portrait Image on Desktop */}
            <div className="hidden lg:block lg:col-span-4 relative aspect-3/4 overflow-hidden bg-[#E8DECE] -mb-8">
              <Image
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80"
                alt="Courtyard lightwell and clay architectural elements"
                fill
                sizes="33vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-6 z-10">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#F8F5EE] font-sans-clean">
                  Courtyard Geometry &bull; Kurundu House
                </span>
              </div>
            </div>
          </div>

          {/* Compact Discovery Bar overlapping lower image boundary */}
          <div className="mt-6 lg:mt-0 lg:absolute lg:-bottom-8 lg:left-8 lg:right-16 z-20">
            <DiscoveryBar />
          </div>
        </div>
      </section>

      {/* 2. Featured Stays: One Large Feature and Two Smaller Previews */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-[#E8DECE]">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B7268] font-sans-clean block mb-1">
              Curator Selection
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#252923]">
              Featured Sanctuaries
            </h2>
          </div>
          <Link
            href="/stays"
            className="mt-3 md:mt-0 text-xs uppercase tracking-[0.2em] text-[#B9684C] hover:text-[#354237] transition-colors"
          >
            Browse all 6 demonstration villas &rarr;
          </Link>
        </div>

        {/* Asymmetrical composition: 1 large feature, 2 smaller stacked previews */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {featuredVillas[0] && (
            <div className="lg:col-span-7">
              <VillaCard villa={featuredVillas[0]} priority />
            </div>
          )}

          <div className="lg:col-span-5 space-y-8">
            {featuredVillas.slice(1, 3).map((villa) => (
              <VillaCard key={villa.id} villa={villa} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Choose Your Surroundings — Coast, Hills, Countryside */}
      <section className="bg-[#E8DECE]/40 py-20 px-6 sm:px-8 border-y border-[#E8DECE]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B7268] font-sans-clean block mb-2">
              Landscape Geographies
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-[#252923]">
              Choose Your Surroundings
            </h2>
            <p className="text-sm text-[#252923]/70 font-light mt-2">
              Sri Lanka transitions from Indian Ocean reefs to cloud forest contours within three hours of unhurried rail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Coast */}
            <Link
              href="/stays?environment=Coast"
              className="group relative aspect-4/5 overflow-hidden bg-[#E8DECE] border border-[#E8DECE] flex flex-col justify-end p-6"
            >
              <Image
                src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80"
                alt="Southern coastal shoreline"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#252923]/90 via-[#252923]/40 to-transparent" />
              <div className="relative z-10 text-[#F8F5EE] space-y-1">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#E8DECE] font-sans-clean">
                  Southern Fringe
                </span>
                <h3 className="font-serif-display text-2xl font-normal">The Coast</h3>
                <p className="text-xs text-[#E8DECE]/80 font-light leading-relaxed">
                  Salt spray, lagoon stillness, and trade winds moving through open-air pavilions.
                </p>
              </div>
            </Link>

            {/* Hills */}
            <Link
              href="/stays?environment=Hills"
              className="group relative aspect-4/5 overflow-hidden bg-[#E8DECE] border border-[#E8DECE] flex flex-col justify-end p-6"
            >
              <Image
                src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=900&q=80"
                alt="Misty tea gardens in central highlands"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#252923]/90 via-[#252923]/40 to-transparent" />
              <div className="relative z-10 text-[#F8F5EE] space-y-1">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#E8DECE] font-sans-clean">
                  Elevation 1,400m
                </span>
                <h3 className="font-serif-display text-2xl font-normal">The Hills</h3>
                <p className="text-xs text-[#E8DECE]/80 font-light leading-relaxed">
                  Crisp highland mist, stone fireplaces, and views cascading over tea ridges.
                </p>
              </div>
            </Link>

            {/* Countryside */}
            <Link
              href="/stays?environment=Countryside"
              className="group relative aspect-4/5 overflow-hidden bg-[#E8DECE] border border-[#E8DECE] flex flex-col justify-end p-6"
            >
              <Image
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80"
                alt="Rainforest canopy and dry zone rocks"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#252923]/90 via-[#252923]/40 to-transparent" />
              <div className="relative z-10 text-[#F8F5EE] space-y-1">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#E8DECE] font-sans-clean">
                  Lowland Jungle & Ancient Tanks
                </span>
                <h3 className="font-serif-display text-2xl font-normal">Countryside</h3>
                <p className="text-xs text-[#E8DECE]/80 font-light leading-relaxed">
                  Cinnamon groves, freshwater swimming streams, and boulder-strewn quiet.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Short Editorial Brand Statement */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 text-center space-y-6">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#B9684C] font-sans-clean font-medium">
          Editorial Ethos
        </span>
        <blockquote className="font-serif-display text-2xl sm:text-4xl text-[#252923] font-normal leading-snug">
          “True luxury in the tropics is not marble cladding or noisy machinery. It is the breeze through teak louvres, shadows cast across rammed earth, and hours that slip away without an agenda.”
        </blockquote>
        <div className="w-12 h-px bg-[#354237]/30 mx-auto" />
        <p className="text-xs uppercase tracking-[0.25em] text-[#6B7268] font-sans-clean">
          Geoffrey Bawa & The Tropical Modernist Legacy
        </p>
      </section>

      {/* 5. Property Spotlight with Architectural Image & Concise Description */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="bg-[#354237] text-[#F8F5EE] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          <div className="lg:col-span-7 relative aspect-16/10 lg:aspect-auto min-h-[380px] bg-[#252923]">
            <Image
              src={spotlightVilla.coverImage.src}
              alt={spotlightVilla.coverImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#E8DECE] font-sans-clean">
                Architectural Spotlight
              </span>
              <h3 className="font-serif-display text-3xl sm:text-4xl text-[#F8F5EE]">
                {spotlightVilla.name}
              </h3>
              <p className="font-serif-display italic text-sm text-[#E8DECE]/80">
                {spotlightVilla.tagline}
              </p>
              <p className="text-xs sm:text-sm text-[#F8F5EE]/80 font-light leading-relaxed pt-2">
                {spotlightVilla.shortDescription}
              </p>
              <div className="pt-3 border-t border-[#F8F5EE]/10 text-xs text-[#E8DECE]">
                <strong className="font-medium block uppercase tracking-wider text-[10px] mb-1">
                  Design Note:
                </strong>
                {spotlightVilla.architecturalNote}
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#E8DECE]/60 block">
                  Illustrative rate
                </span>
                <span className="font-serif-display text-xl text-[#F8F5EE]">
                  ${spotlightVilla.sampleNightlyRate || "—"}{" "}
                  <span className="text-xs font-sans text-[#E8DECE]/70">/ night</span>
                </span>
              </div>
              <Link
                href={`/stays/${spotlightVilla.slug}`}
                className="bg-[#F8F5EE] text-[#354237] hover:bg-[#E8DECE] px-5 py-2.5 text-xs uppercase tracking-[0.2em] font-sans-clean transition-colors"
              >
                Inspect Villa
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. “How inquiries work” in three clear steps */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B7268] font-sans-clean block mb-2">
            The HAVEN Process
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[#252923]">
            How Inquiries Work
          </h2>
          <p className="text-xs sm:text-sm text-[#6B7268] font-light mt-2">
            We prioritize bespoke human conversations over automated marketplace booking engines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Step 1 */}
          <div className="border-t border-[#E8DECE] pt-6 space-y-3">
            <span className="font-serif-display text-3xl text-[#B9684C]">01</span>
            <h3 className="font-serif-display text-xl text-[#252923]">
              Curate & Shortlist
            </h3>
            <p className="text-xs text-[#252923]/80 font-light leading-relaxed">
              Explore our fictional demonstration listings by terrain, capacity, and architectural rhythm. Bookmark your preferred stays locally.
            </p>
          </div>

          {/* Step 2 */}
          <div className="border-t border-[#E8DECE] pt-6 space-y-3">
            <span className="font-serif-display text-3xl text-[#B9684C]">02</span>
            <h3 className="font-serif-display text-xl text-[#252923]">
              Draft Your Window
            </h3>
            <p className="text-xs text-[#252923]/80 font-light leading-relaxed">
              Select your target dates and party size. Dates act as conversation preferences rather than verified reservations.
            </p>
          </div>

          {/* Step 3 */}
          <div className="border-t border-[#E8DECE] pt-6 space-y-3">
            <span className="font-serif-display text-3xl text-[#B9684C]">03</span>
            <h3 className="font-serif-display text-xl text-[#252923]">
              Connect Directly
            </h3>
            <p className="text-xs text-[#252923]/80 font-light leading-relaxed">
              Continue seamlessly via WhatsApp or copy formatted inquiry parameters for email correspondence. No payments are handled here.
            </p>
          </div>
        </div>
      </section>

      {/* 7. A Restrained Gallery of Atmosphere and Details */}
      <section className="bg-[#F8F5EE] border-t border-[#E8DECE] pt-16 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B7268] font-sans-clean block mb-1">
                Visual Rhythm
              </span>
              <h2 className="font-serif-display text-3xl text-[#252923]">
                Atmosphere & Materials
              </h2>
            </div>
            <p className="text-xs text-[#6B7268] italic font-serif-display mt-2 sm:mt-0">
              Granite, teak, unbaked earth, and monsoon rains.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="relative aspect-3/4 overflow-hidden bg-[#E8DECE]">
              <Image
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                alt="Teak dining table in tropical pavilion"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-3/4 overflow-hidden bg-[#E8DECE] mt-4 sm:mt-8">
              <Image
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
                alt="Monolithic stone outdoor bath"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-3/4 overflow-hidden bg-[#E8DECE]">
              <Image
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
                alt="Eucalyptus fireplace lounge"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-3/4 overflow-hidden bg-[#E8DECE] mt-4 sm:mt-8">
              <Image
                src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
                alt="Canopy foliage surrounding pavilion"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8">
        <div className="border-b border-[#E8DECE] pb-4 mb-8">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B7268] font-sans-clean block mb-1">
            Clarity & Guidance
          </span>
          <h2 className="font-serif-display text-3xl text-[#252923]">
            Frequently Addressed
          </h2>
        </div>

        <div className="divide-y divide-[#E8DECE]">
          <div className="py-6 space-y-2">
            <h3 className="font-serif-display text-lg text-[#252923]">
              Are these villas currently open for public booking?
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7268] font-light leading-relaxed">
              No. HAVEN is a frontend-only open-source design and technical concept showcase. All properties are fictional representations created to demonstrate refined editorial web design and hospitality user journeys.
            </p>
          </div>

          <div className="py-6 space-y-2">
            <h3 className="font-serif-display text-lg text-[#252923]">
              How are nightly rates calculated?
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7268] font-light leading-relaxed">
              Any rates shown are purely illustrative sample figures for layout demonstration. In actual boutique hospitality, rates vary considerably based on monsoonal shoulder seasons, festive peaks, and party sizes.
            </p>
          </div>

          <div className="py-6 space-y-2">
            <h3 className="font-serif-display text-lg text-[#252923]">
              Does selecting dates confirm villa availability?
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7268] font-light leading-relaxed">
              No. Because HAVEN operates without a live inventory or booking engine, date fields function solely as visitor preferences to structure your inquiry draft.
            </p>
          </div>

          <div className="py-6 space-y-2">
            <h3 className="font-serif-display text-lg text-[#252923]">
              Where is my saved property shortlist stored?
            </h3>
            <p className="text-xs sm:text-sm text-[#6B7268] font-light leading-relaxed">
              Your saved stays are stored securely in your browser&apos;s local storage. They remain private to your device and can be cleared at any time from the Saved page.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Contact Invitation & Final Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="bg-[#E8DECE]/50 border border-[#E8DECE] p-8 sm:p-16 text-center space-y-6">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#B9684C] font-sans-clean font-medium">
            Personal Concierge Dialogue
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl text-[#252923] max-w-2xl mx-auto">
            Seeking a tailor-made island itinerary?
          </h2>
          <p className="text-sm text-[#252923]/70 font-light max-w-xl mx-auto leading-relaxed">
            Reach out to our curatorial team to discuss bespoke journeys across Sri Lanka, architectural recommendations, or project collaborations.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-block bg-[#354237] hover:bg-[#252923] text-[#F8F5EE] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-sans-clean transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
