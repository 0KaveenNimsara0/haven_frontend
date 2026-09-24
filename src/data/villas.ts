import { Villa, Collection } from "@/types/villa";

/**
 * Six clearly identified fictional demonstration listings.
 * Visual and photographic assets are royalty-free architectural and landscape imagery from Unsplash.
 * No real business affiliations or genuine reservation guarantees are made.
 */

export const SAMPLE_VILLAS: Villa[] = [
  {
    id: "haven-01",
    slug: "villa-kalapuwa",
    name: "Villa Kalapuwa",
    tagline: "Waterfront stillness on the Galle lagoon edge",
    region: "Southern Coast",
    locationLabel: "TALPE / GALLE DISTRICT",
    environmentType: "Coast",
    shortDescription:
      "A pavilion residence sheltered by ancient cinnamon groves and calm lagoon waters, framed in polished basalt and reclaimed teak timber.",
    longDescription: [
      "Positioned along a tranquil inlet moments from the southern surf, Villa Kalapuwa was conceived as a sequence of open-sided pavilions that invite ocean breezes through shade-dappled verandahs.",
      "The residence balances minimalist concrete geometries with handcrafted tropical timber screens. Mornings begin with birdcalls across the lagoon shallows, followed by long lunches prepared in the outdoor spice pavilion.",
      "Conceived for contemplative living, the central courtyard frames a twenty-meter pool reflecting coconut palms and sky, dissolving boundaries between interior comfort and island wilderness."
    ],
    architecturalNote:
      "Inspired by the tropical modernism movement, using cross-ventilating roof planes, crushed quartz courtyards, and deep overhanging eaves.",
    guestCapacity: 8,
    bedrooms: 4,
    bathrooms: 4,
    sampleNightlyRate: 740,
    currency: "USD",
    amenities: [
      "Lap Pool",
      "Private Chef Kitchen",
      "Lagoon Deck",
      "Yoga Shala",
      "Bespoke Library",
      "Dedicated House Butler",
      "Tropical Garden"
    ],
    collections: ["coastal-hideaways", "space-for-a-group", "architectural-sanctuaries"],
    coverImage: {
      src: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80",
      alt: "Villa Kalapuwa open living pavilion fronting water and palms",
      caption: "Main living pavilion at dusk overlooking the reflecting pool",
      credit: "Unsplash - Architectural Photography Concept",
      aspect: "landscape",
    },
    secondaryHeroImage: {
      src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
      alt: "Lush tropical courtyard detail with raw stone and foliage",
      caption: "Internal palm lightwell connecting guest pavilions",
      credit: "Unsplash - Architectural Detail",
      aspect: "portrait",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80",
        alt: "Exterior view of pavilion and swimming pool",
        caption: "Central saltwater pool mirroring coastal sky",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
        alt: "Open-plan dining room with teak table and garden view",
        caption: "Teak refectory dining opening directly onto the verandah",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
        alt: "Master suite with king bed and linen drapery",
        caption: "Master sanctuary with unbleached linen and garden breeze",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1400&q=80",
        alt: "Stone bath tub open to private courtyard",
        caption: "Monolithic terrazzo soaking bath open to private sky",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
        alt: "Verandah outdoor seating corner",
        caption: "Shaded reading nook framed by bamboo blinds",
        credit: "Unsplash Concept Asset",
      },
    ],
    highlights: [
      "Direct lagoon frontage with private kayak slipway",
      "Private chef service highlighting southern coastal recipes",
      "Designed for gentle trade winds without dependent air cooling",
      "12-minute bicycle ride through paddy fields to Wijaya Beach"
    ],
    isFeatured: true,
  },
  {
    id: "haven-02",
    slug: "amuna-estate",
    name: "Amuna Estate",
    tagline: "Highland mist and heritage tea ridges in Dickoya",
    region: "Central Highlands",
    locationLabel: "HATTON / DICKOYA VALLEY",
    environmentType: "Hills",
    shortDescription:
      "A century-old planter's residence restored with hand-hewn granite, brass appointments, and dramatic vistas over tiered emerald valleys.",
    longDescription: [
      "Perched at 1,400 meters elevation in the Dickoya amphitheatre, Amuna Estate preserves the unhurried elegance of Ceylon's hill country while paring back ornamentation in favor of natural textures.",
      "Open fireplaces burn eucalyptus wood on cool mountain evenings, while floor-to-ceiling iron-framed casements reveal swirling morning mist over tea pluckers along the ridge lines.",
      "The estate serves single-estate infusions picked on-site, accompanied by quiet library hours and guided ridge trail walks through indigenous cloud forests."
    ],
    architecturalNote:
      "Cut stone masonry paired with reclaimed ironwood floors, pitched timber gables, and wide glass view bays oriented toward Adam's Peak.",
    guestCapacity: 6,
    bedrooms: 3,
    bathrooms: 3,
    sampleNightlyRate: 620,
    currency: "USD",
    amenities: [
      "Open Fireplaces",
      "Highland Tea Tasting Room",
      "Panoramic Heated Plunge",
      "Mountain Library",
      "Forest Walking Trail",
      "Private Butler"
    ],
    collections: ["hill-country-escapes", "architectural-sanctuaries"],
    coverImage: {
      src: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
      alt: "Amuna Estate stone manor house overlooking rolling tea plantations",
      caption: "Highland stone lodge surrounded by emerald tea contours",
      credit: "Unsplash - Mountain Estate Photography",
      aspect: "landscape",
    },
    secondaryHeroImage: {
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
      alt: "Misty highlands and tea covered hills",
      caption: "Morning valley mist rising above the Dickoya basin",
      credit: "Unsplash - Nature Concept",
      aspect: "portrait",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
        alt: "Exterior facade of the stone estate",
        caption: "Granite masonry facade facing the morning sun",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",
        alt: "Living room with open stone hearth and mountain views",
        caption: "Main salon warmed by open log hearth",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",
        alt: "Bedroom with bay window over tea hills",
        caption: "Valley-view bedroom with morning tea station",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=80",
        alt: "Stone terrace overlooking hillside tea estate",
        caption: "Breakfast terrace hanging over the valley contours",
        credit: "Unsplash Concept Asset",
      }
    ],
    highlights: [
      "Elevation 1,420m with crisp mountain microclimate",
      "Curated single-origin artisanal tea tasting ritual",
      "Direct access to private ridge trails and eucalyptus forest",
      "Cosy evening fireplaces and estate-grown botanical dining"
    ],
    isFeatured: true,
  },
  {
    id: "haven-03",
    slug: "kurundu-house",
    name: "Kurundu House",
    tagline: "Sculptural earth and shadow amid cinnamon woodlands",
    region: "Southern Coast",
    locationLabel: "AHANGAMA / KABALANA",
    environmentType: "Coast",
    shortDescription:
      "A raw rammed-earth sanctuary hidden within three acres of cinnamon forest, 800 meters from Ahangama's quietest breaks.",
    longDescription: [
      "Kurundu House takes cues from the earthy hues of southern clay and the rich fragrance of peeling cinnamon bark. Walls of compacted local earth provide thermal mass, keeping interiors naturally temperate during midday heat.",
      "The compound is structured around a central open-air atrium where rainwater collects in a stone basin, honoring traditional agricultural hydrology.",
      "Here, days unfold slowly: morning surfs on nearby sandbars, afternoon siestas on sun-warmed clay benches, and twilight candlelit dinners under towering jackfruit trees."
    ],
    architecturalNote:
      "Built with unbaked rammed earth, raw timber columns, unglazed terracotta tiling, and low-slung roof cantilevers.",
    guestCapacity: 4,
    bedrooms: 2,
    bathrooms: 2,
    sampleNightlyRate: 490,
    currency: "USD",
    amenities: [
      "Courtyard Plunge",
      "Outdoor Rain Showers",
      "Surfboard Storage & Wash",
      "Private Cinnamon Trail",
      "Farm-to-Table Breakfast",
      "Dedicated Host"
    ],
    collections: ["coastal-hideaways", "architectural-sanctuaries"],
    coverImage: {
      src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
      alt: "Rammed earth sanctuary Kurundu House with courtyard water basin",
      caption: "Terracotta and rammed earth pavilion under coastal canopy",
      credit: "Unsplash - Earth Architecture",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
        alt: "Central rammed earth courtyard with water basin",
        caption: "Rain courtyard centering the living spaces",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
        alt: "Minimalist concrete kitchen with garden views",
        caption: "Raw cement kitchen with artisanal earthenware",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
        alt: "Minimal bedroom with linen and timber shutters",
        caption: "Garden bedroom shuttered against midday heat",
        credit: "Unsplash Concept Asset",
      }
    ],
    highlights: [
      "Walkable distance to secret surf peaks and coastal reefs",
      "Rammed-earth construction naturally cooler by 4-5 degrees",
      "Zero single-use plastics and solar-assisted water heating",
      "Locally harvested cinnamon gift box on arrival"
    ],
    isFeatured: true,
  },
  {
    id: "haven-04",
    slug: "the-monolith-sigiriya",
    name: "The Monolith",
    tagline: "Subterranean quietude facing ancient rock silhouettes",
    region: "Cultural Triangle",
    locationLabel: "SIGIRIYA / MATALE DISTRICT",
    environmentType: "Countryside",
    shortDescription:
      "A secluded pavilion framed by ancient water tanks and boulder gardens, offering unhurried vantage points toward the Sigiriya ridge.",
    longDescription: [
      "Nestled on the threshold of Sri Lanka's dry zone woodlands, The Monolith celebrates the ancient stone masonry and hydraulic traditions of the king's gardens.",
      "The residence employs stepped granite retaining walls and deep recessed glass walls that frame wild peacock trails and water lily pools.",
      "Evenings offer unobstructed star vistas free from urban glow, accompanied by dry-country cricket choruses and chilled lemongrass elixirs."
    ],
    architecturalNote:
      "Dry-stone granite construction with low-impact steel roof overhangs that echo archaeological monastic shelters.",
    guestCapacity: 6,
    bedrooms: 3,
    bathrooms: 3,
    // Intentionally omit sampleNightlyRate to demonstrate "Request pricing" fallback
    sampleNightlyRate: undefined,
    currency: "USD",
    amenities: [
      "Natural Rock Pool",
      "Stargazing Roof Terrace",
      "Ayurvedic Herbal Garden",
      "Archaeologist Guide on Request",
      "Private Estate Vehicle",
      "Breakfast Pavilion"
    ],
    collections: ["architectural-sanctuaries"],
    coverImage: {
      src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
      alt: "The Monolith stone villa surrounded by dry forest and rocky terrain",
      caption: "Stepped granite pavilion blending into dry-zone forest",
      credit: "Unsplash - Stone Pavilion Architecture",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
        alt: "Granite residence integrated into forest",
        caption: "Raw stone facade facing ancient boulder fields",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=80",
        alt: "Minimalist bathroom with natural granite finishes",
        caption: "Bathroom carved beside natural dry-zone boulders",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
        alt: "Terrace overlooking water reservoir",
        caption: "Covered verandah over lily pond reservoir",
        credit: "Unsplash Concept Asset",
      }
    ],
    highlights: [
      "Unobstructed views toward historic rock silhouettes",
      "Private natural stone pool fed by sustainable rainwater wells",
      "Nightly stargazing with telescope and cultural astronomer",
      "Zero light pollution preserve for deep rest"
    ],
    isFeatured: false,
  },
  {
    id: "haven-05",
    slug: "tangalle-cliff-house",
    name: "Tangalle Cliff House",
    tagline: "Dramatic ocean swells and wild coconut bluff living",
    region: "Southern Coast",
    locationLabel: "MAWELLA / TANGALLE",
    environmentType: "Coast",
    shortDescription:
      "Perched on a rocky promontory overlooking Mawella Bay, offering sweeping Indian Ocean horizons and cliffside ocean breezes.",
    longDescription: [
      "Tangalle Cliff House commands a panoramic cliff perch where the rhythmic crash of southern ocean swells sets the pace of every hour.",
      "The compound includes a cantilevered teak deck suspended above sea spray and a 25-meter infinity pool that meets the ocean horizon.",
      "Suites feature timber louvres that open fully to ocean air, allowing guests to sleep to sea breezes without mechanical noise."
    ],
    architecturalNote:
      "Cantilevered cast concrete with weathered teak cladding designed to withstand maritime salinity gracefully.",
    guestCapacity: 10,
    bedrooms: 5,
    bathrooms: 5,
    sampleNightlyRate: 1150,
    currency: "USD",
    amenities: [
      "25m Horizon Lap Pool",
      "Direct Cliff Trail to Beach",
      "Full Villa Staff & Private Chef",
      "Sunset Cocktail Terrace",
      "Outdoor Dining Pavilion",
      "Wine Cellar Room"
    ],
    collections: ["coastal-hideaways", "space-for-a-group"],
    coverImage: {
      src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
      alt: "Tangalle Cliff House infinity pool overlooking the southern ocean",
      caption: "Cliffside infinity edge merging with the Indian Ocean",
      credit: "Unsplash - Coastal Living",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
        alt: "Infinity pool on coastal cliff",
        caption: "Sunset deck perched above the rolling southern breaks",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80",
        alt: "Master suite with open ocean panorama",
        caption: "King master room oriented to sunrise swells",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80",
        alt: "Dining pavilion under stars",
        caption: "Alfresco dinner table seating ten above the rocks",
        credit: "Unsplash Concept Asset",
      }
    ],
    highlights: [
      "Expansive 5-bedroom layout accommodating multi-generational gatherings",
      "Private coastal path descending to secluded cove sands",
      "Curated seafood feasts sourced daily from Mawella fishermen",
      "Year-round sea turtles spotted from the cliffside terrace"
    ],
    isFeatured: false,
  },
  {
    id: "haven-06",
    slug: "kottawa-rainforest-retreat",
    name: "Kottawa Canopy Pavilion",
    tagline: "Canopy whispers and freshwater streams in the lowland jungle",
    region: "Western Coastline",
    locationLabel: "KOTTAWA ARBORETUM / GALLE HINTERLAND",
    environmentType: "Countryside",
    shortDescription:
      "An elevated glass-and-ironwood pavilion suspended above a crystalline stream within Sri Lanka's endemic lowland rainforest.",
    longDescription: [
      "Tucked thirty minutes inland from the coast within a rare pocket of primary lowland forest, Kottawa Canopy Pavilion elevates guests into the tree crowns.",
      "The architecture touches the earth lightly on slender pilotis, allowing subterranean root networks and forest floor streams to pass undisturbed beneath the living quarters.",
      "Guests wake to the calls of purple-faced langurs and Sri Lanka grey hornbills, reading in net hammocks suspended across the rainforest canopy."
    ],
    architecturalNote:
      "Elevated post-and-beam construction using recycled railway sleepers, blackened steel, and operable floor-to-ceiling glass gills.",
    guestCapacity: 4,
    bedrooms: 2,
    bathrooms: 2,
    sampleNightlyRate: 420,
    currency: "USD",
    amenities: [
      "Natural Stream Plunge Pool",
      "Suspended Canopy Hammocks",
      "Botanical Guide on Request",
      "Yoga & Meditation Deck",
      "Organic Forest Garden Dining",
      "Solar Powered Energy"
    ],
    collections: ["coastal-hideaways", "architectural-sanctuaries"],
    coverImage: {
      src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80",
      alt: "Kottawa Canopy Pavilion elevated amid lush tropical jungle canopy",
      caption: "Elevated timber pavilion suspended within the rainforest tree line",
      credit: "Unsplash - Rainforest Architecture",
      aspect: "landscape",
    },
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80",
        alt: "Jungle pavilion overview",
        caption: "Canopy level architecture immersed in primary woodland",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
        alt: "Bedroom surrounded by tropical greenery",
        caption: "Glass-walled bedroom open to emerald foliage",
        credit: "Unsplash Concept Asset",
      },
      {
        src: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1400&q=80",
        alt: "Outdoor bathtub surrounded by ferns",
        caption: "Canopy soaking tub beside cascading mountain stream",
        credit: "Unsplash Concept Asset",
      }
    ],
    highlights: [
      "Total privacy within private conservation-bordering sanctuary",
      "Pure gravity-fed spring water and freshwater swimming stream",
      "Direct walks into the Kottawa Arboretum with resident naturalist",
      "Solar-powered low-impact design"
    ],
    isFeatured: false,
  }
];

export const COLLECTIONS: Collection[] = [
  {
    slug: "coastal-hideaways",
    title: "Coastal Hideaways",
    subtitle: "Salt spray, lagoon shallows & shade under coconut palms",
    description:
      "A curated collection of ocean-facing sanctuaries and lagoon pavilions across Sri Lanka's southern fringe, oriented toward sea breezes and quiet tides.",
    curatorNote:
      "Each stay offers immediate proximity to saltwater while providing secluded courtyards insulated from busy coastal thoroughfares.",
    coverImage: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "hill-country-escapes",
    title: "Hill-Country Escapes",
    subtitle: "Mist-covered ridges, wood fires & tea valley serenity",
    description:
      "Highland properties nestled along the dramatic mountain amphitheaters of Hatton and Dickoya, where evenings call for fireside reading and crisp morning air.",
    curatorNote:
      "Experience cooler elevations, century-old stone craftsmanship, and sweeping panoramas across terraced tea gardens.",
    coverImage: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "space-for-a-group",
    title: "Space for a Group",
    subtitle: "Multi-bedroom estates for shared meals and unhurried days",
    description:
      "Residences thoughtfully configured with generous social spaces, separate bedroom pavilions, and expansive dining tables to comfortably gather friends or families.",
    curatorNote:
      "All selected stays in this grouping offer at least 4 private suites and dedicated staff to accommodate shared living effortlessly.",
    coverImage: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "architectural-sanctuaries",
    title: "Architectural Sanctuaries",
    subtitle: "Tropical modernism, rammed earth & sensitive site placement",
    description:
      "Structures that honor the landscape through passive ventilation, local tactile materials, and seamless relationships between interior volumes and wilderness.",
    curatorNote:
      "Created in celebration of Sri Lanka's legacy of climatically responsive tropical design and respectful restraint.",
    coverImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
  },
];

export const REGIONS: Villa["region"][] = [
  "Southern Coast",
  "Central Highlands",
  "Cultural Triangle",
  "Western Coastline",
];

export const ALL_AMENITIES: string[] = [
  "Lap Pool",
  "Private Chef Kitchen",
  "Lagoon Deck",
  "Yoga Shala",
  "Open Fireplaces",
  "Highland Tea Tasting Room",
  "Panoramic Heated Plunge",
  "Natural Rock Pool",
  "Surfboard Storage & Wash",
  "Dedicated House Butler",
  "Outdoor Rain Showers"
];
