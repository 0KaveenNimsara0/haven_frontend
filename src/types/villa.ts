export type Region = "Southern Coast" | "Central Highlands" | "Cultural Triangle" | "Western Coastline";

export type CollectionSlug = "coastal-hideaways" | "hill-country-escapes" | "space-for-a-group" | "architectural-sanctuaries";

export interface Amenity {
  id: string;
  name: string;
  category: "wellness" | "architecture" | "service" | "leisure";
}

export interface VillaImage {
  src: string;
  alt: string;
  caption?: string;
  credit: string;
  aspect?: "landscape" | "portrait" | "square";
}

export interface Villa {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  region: Region;
  locationLabel: string;
  environmentType: "Coast" | "Hills" | "Countryside";
  shortDescription: string;
  longDescription: string[];
  architecturalNote: string;
  guestCapacity: number;
  bedrooms: number;
  bathrooms: number;
  // Sample illustrative nightly rate in USD (optional sample rate)
  sampleNightlyRate?: number;
  currency: string;
  amenities: string[];
  collections: CollectionSlug[];
  coverImage: VillaImage;
  secondaryHeroImage?: VillaImage;
  gallery: VillaImage[];
  highlights: string[];
  isFeatured?: boolean;
}

export interface Collection {
  slug: CollectionSlug;
  title: string;
  subtitle: string;
  description: string;
  curatorNote: string;
  coverImage: string;
}

export interface InquiryDraft {
  villaId: string;
  villaName: string;
  villaSlug: string;
  checkIn: string;
  checkOut: string;
  guestCount: number;
  guestName: string;
  guestEmail?: string;
  specialRequests?: string;
}
