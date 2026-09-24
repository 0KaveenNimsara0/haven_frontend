import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Users, BedDouble, Bath, CheckCircle2, MapPin } from "lucide-react";
import { SAMPLE_VILLAS } from "@/data/villas";
import { GalleryViewer } from "@/components/GalleryViewer";
import { InquiryPanel } from "@/components/InquiryPanel";
import { VillaCard } from "@/components/VillaCard";

// Generate all local listing routes at build time for static export
export function generateStaticParams() {
  return SAMPLE_VILLAS.map((villa) => ({
    slug: villa.slug,
  }));
}

export default async function VillaDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const villa = SAMPLE_VILLAS.find((v) => v.slug === slug);

  if (!villa) {
    notFound();
  }

  // Related stays from same region or sharing collection tags
  const relatedVillas = SAMPLE_VILLAS.filter(
    (v) => v.id !== villa.id && (v.region === villa.region || v.collections.some((c) => villa.collections.includes(c)))
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 space-y-16">
      {/* Breadcrumb / Back Link */}
      <div className="flex items-center justify-between border-b border-[#E8DECE] pb-4 text-xs">
        <Link
          href="/stays"
          className="inline-flex items-center text-[#6B7268] hover:text-[#252923] uppercase tracking-widest font-sans-clean transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-2" /> Back to All Stays
        </Link>
        <span className="text-[#6B7268] uppercase tracking-widest text-[10px]">
          Fictional Demonstration Listing &bull; ID: {villa.id}
        </span>
      </div>

      {/* Editorial Title & Location Intro */}
      <div className="space-y-4 max-w-4xl">
        <div className="flex items-center space-x-2 text-[11px] uppercase tracking-[0.25em] text-[#B9684C] font-sans-clean font-medium">
          <MapPin className="w-3.5 h-3.5" />
          <span>{villa.locationLabel}</span>
          <span>&bull;</span>
          <span>{villa.region}</span>
        </div>
        <h1 className="font-serif-display text-4xl sm:text-6xl text-[#252923] font-normal leading-tight">
          {villa.name}
        </h1>
        <p className="font-serif-display italic text-lg sm:text-xl text-[#6B7268]">
          “{villa.tagline}”
        </p>
      </div>

      {/* Full Photographic Gallery with Fullscreen Lightbox */}
      <GalleryViewer images={villa.gallery} title={villa.name} />

      {/* Main Content Layout: Villa Story vs Sticky Inquiry Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Architectural Story & Details (Span 7) */}
        <div className="lg:col-span-7 space-y-12">
          {/* Key Specs Bar */}
          <div className="grid grid-cols-3 gap-4 border-y border-[#E8DECE] py-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-2">
              <Users className="w-4 h-4 text-[#354237]" />
              <div>
                <span className="text-xs uppercase tracking-wider text-[#6B7268] block">
                  Capacity
                </span>
                <span className="font-serif-display text-lg text-[#252923]">
                  {villa.guestCapacity} Guests
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-2 border-x border-[#E8DECE] px-4">
              <BedDouble className="w-4 h-4 text-[#354237]" />
              <div>
                <span className="text-xs uppercase tracking-wider text-[#6B7268] block">
                  Bedrooms
                </span>
                <span className="font-serif-display text-lg text-[#252923]">
                  {villa.bedrooms} Suites
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-baseline gap-2 pl-4">
              <Bath className="w-4 h-4 text-[#354237]" />
              <div>
                <span className="text-xs uppercase tracking-wider text-[#6B7268] block">
                  Bathrooms
                </span>
                <span className="font-serif-display text-lg text-[#252923]">
                  {villa.bathrooms} Baths
                </span>
              </div>
            </div>
          </div>

          {/* Description & Narrative */}
          <div className="space-y-6">
            <h2 className="font-serif-display text-2xl text-[#252923]">
              The Atmosphere
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#252923]/85 font-light leading-relaxed">
              {villa.longDescription.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Architectural Notes */}
          <div className="bg-[#E8DECE]/40 p-6 sm:p-8 border-l-2 border-[#354237] space-y-2">
            <h3 className="text-xs uppercase tracking-[0.25em] text-[#354237] font-sans-clean font-medium">
              Architectural Context & Materiality
            </h3>
            <p className="font-serif-display italic text-base text-[#252923]">
              {villa.architecturalNote}
            </p>
          </div>

          {/* Curated Highlights */}
          <div className="space-y-4">
            <h2 className="font-serif-display text-2xl text-[#252923]">
              Curator Highlights
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {villa.highlights.map((highlight, i) => (
                <div key={i} className="flex items-start text-xs sm:text-sm text-[#252923]/80 font-light">
                  <CheckCircle2 className="w-4 h-4 text-[#B9684C] shrink-0 mr-2.5 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities Breakdown */}
          <div className="space-y-4 pt-4 border-t border-[#E8DECE]">
            <h2 className="font-serif-display text-2xl text-[#252923]">
              Sanctuary Appointments
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {villa.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="bg-[#F8F5EE] border border-[#E8DECE] p-3 text-xs text-[#252923]"
                >
                  {amenity}
                </div>
              ))}
            </div>
          </div>

          {/* Compliance & Authenticity Notice */}
          <div className="border-t border-[#E8DECE] pt-6 text-xs text-[#6B7268] space-y-2 font-light">
            <p>
              <strong className="font-medium text-[#252923]">Demonstration Notice:</strong> This listing is an imaginative architectural design concept. No real guest bookings, verified physical addresses, star ratings, or real operator affiliations exist.
            </p>
          </div>
        </div>

        {/* Right Column: Inquiry & Booking Preference Panel (Span 5) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <InquiryPanel villa={villa} />
        </div>
      </div>

      {/* Related Stays */}
      {relatedVillas.length > 0 && (
        <div className="border-t border-[#E8DECE] pt-16 space-y-8">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#6B7268] font-sans-clean block mb-1">
                Further Exploration
              </span>
              <h2 className="font-serif-display text-3xl text-[#252923]">
                Similar Sanctuaries
              </h2>
            </div>
            <Link
              href="/stays"
              className="text-xs uppercase tracking-widest text-[#B9684C] hover:text-[#354237] transition-colors"
            >
              Browse all &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedVillas.map((relVilla) => (
              <VillaCard key={relVilla.id} villa={relVilla} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
