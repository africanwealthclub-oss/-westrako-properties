// Westrako Properties Limited — demo data model and SAMPLE seed data.
//
// HONESTY: Westrako has sent us no real land list, prices, photos, team
// details or contact details. Everything seeded here is SAMPLE content that
// Westrako replaces with their real content at kickoff. Every listing is
// marked "Sample listing" on the site, and every price is "Price on enquiry"
// — no prices, statistics, testimonials or team members are invented.

export type ListingStatus = 'Available' | 'Reserved' | 'Sold';

export type Listing = {
  id: string;
  title: string;
  location: string;
  size: string;
  type: string;
  status: ListingStatus;
  featured?: boolean;
  description: string;
  features: string[];
  image: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string[];
};

export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  plot: string;
  message: string;
  date: string;
  read: boolean;
};

export type SiteSettings = {
  whatsappNumber: string;
  phone: string;
  email: string;
  instagram: string;
  office: string;
};

export type StoreData = {
  listings: Listing[];
  posts: BlogPost[];
  enquiries: Enquiry[];
  settings: SiteSettings;
};

export const LOCATIONS = [
  'Shai Hills',
  'Dawhenya',
  'Tsopoli',
  'Afienya',
  'Oyibi',
  'Tema Community 25',
] as const;

export const LAND_IMAGES = {
  fieldSunset:
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80&auto=format&fit=crop',
  fieldRoad:
    'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&q=80&auto=format&fit=crop',
  fieldGreen:
    'https://images.unsplash.com/photo-1464146072230-91cabc968266?w=1200&q=80&auto=format&fit=crop',
  sunsetField:
    'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1200&q=80&auto=format&fit=crop',
  countryRoad:
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=80&auto=format&fit=crop',
  forest:
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80&auto=format&fit=crop',
  mistyHills:
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=80&auto=format&fit=crop',
  house:
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80&auto=format&fit=crop',
  // Round 2B additions — all verified live (HTTP 200) on 10 Dec 2026.
  mountainSun:
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&q=80&auto=format&fit=crop',
  lakeHills:
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80&auto=format&fit=crop',
  forestSun:
    'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=1200&q=80&auto=format&fit=crop',
  houseDusk:
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80&auto=format&fit=crop',
  housePool:
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80&auto=format&fit=crop',
  lakeCabin:
    'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=1200&q=80&auto=format&fit=crop',
  houseStreet:
    'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&q=80&auto=format&fit=crop',
  houseBrick:
    'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200&q=80&auto=format&fit=crop',
  forestMist:
    'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=1200&q=80&auto=format&fit=crop',
};

// Locations showcase (Round 2B). Sample photos and generic descriptions only —
// Westrako replaces each photo and line with real site photos and real
// descriptions. No prices, no statistics, no claims about any location.
export type LocationShowcase = {
  location: (typeof LOCATIONS)[number];
  image: string;
  blurb: string;
};

export const LOCATION_SHOWCASE: LocationShowcase[] = [
  {
    location: 'Shai Hills',
    image: LAND_IMAGES.mountainSun,
    blurb: 'Sample photo. Open, green land with room to grow — a quieter setting for your first home.',
  },
  {
    location: 'Dawhenya',
    image: LAND_IMAGES.fieldGreen,
    blurb: 'Sample photo. Greenfield plots close to the main road and the Tema corridor.',
  },
  {
    location: 'Tsopoli',
    image: LAND_IMAGES.countryRoad,
    blurb: 'Sample photo. An affordable entry point around Tema, with road access to the site.',
  },
  {
    location: 'Afienya',
    image: LAND_IMAGES.forestSun,
    blurb: 'Sample photo. Larger plots in a natural, green setting — room for a bigger home.',
  },
  {
    location: 'Oyibi',
    image: LAND_IMAGES.lakeHills,
    blurb: 'Sample photo. A quiet, developing area off the Dodowa road.',
  },
  {
    location: 'Tema Community 25',
    image: LAND_IMAGES.houseDusk,
    blurb: 'Sample photo. Serviced plots in a well-known, established community.',
  },
];

const SAMPLE_FEATURES = [
  'Registered land',
  'Site plan & indenture',
  'Free site viewing',
  'Flexible payment plan',
];

export const seedListings: Listing[] = [
  {
    id: 'shai-hills-plot-1',
    title: 'Residential Plot — Shai Hills',
    location: 'Shai Hills',
    size: '70 × 100 ft',
    type: 'Residential plot',
    status: 'Available',
    featured: true,
    description:
      'Sample listing. A well-positioned residential plot in the fast-growing Shai Hills area, with good road access and a quiet, developing neighbourhood. Ideal for your first home or a long-term investment.',
    features: SAMPLE_FEATURES,
    image: LAND_IMAGES.fieldSunset,
  },
  {
    id: 'shai-hills-half-plot',
    title: 'Half Plot — Shai Hills',
    location: 'Shai Hills',
    size: '35 × 100 ft',
    type: 'Half plot',
    status: 'Available',
    description:
      'Sample listing. A half plot for buyers who want to start small in Shai Hills. Same documented, registered land — sized for a compact home.',
    features: SAMPLE_FEATURES,
    image: LAND_IMAGES.fieldRoad,
  },
  {
    id: 'dawhenya-plot-1',
    title: 'Residential Plot — Dawhenya',
    location: 'Dawhenya',
    size: '70 × 100 ft',
    type: 'Residential plot',
    status: 'Available',
    featured: true,
    description:
      'Sample listing. A standard residential plot in Dawhenya, close to the main road and the growing Dawhenya community. Ready for allocation once payment terms are agreed.',
    features: SAMPLE_FEATURES,
    image: LAND_IMAGES.fieldGreen,
  },
  {
    id: 'dawhenya-acre',
    title: 'One Acre — Dawhenya',
    location: 'Dawhenya',
    size: '1 acre',
    type: 'Acreage',
    status: 'Available',
    description:
      'Sample listing. A full acre in Dawhenya for buyers planning a larger home, a small estate or a long-term land investment.',
    features: SAMPLE_FEATURES,
    image: LAND_IMAGES.sunsetField,
  },
  {
    id: 'tsopoli-plot-1',
    title: 'Residential Plot — Tsopoli',
    location: 'Tsopoli',
    size: '70 × 100 ft',
    type: 'Residential plot',
    status: 'Available',
    featured: true,
    description:
      'Sample listing. A standard plot in Tsopoli, one of the most affordable entry points around Tema. Good access, developing area, documented land.',
    features: SAMPLE_FEATURES,
    image: LAND_IMAGES.countryRoad,
  },
  {
    id: 'afienya-plot-1',
    title: 'Residential Plot — Afienya',
    location: 'Afienya',
    size: '100 × 100 ft',
    type: 'Residential plot',
    status: 'Reserved',
    description:
      'Sample listing. A larger 100 × 100 ft plot in Afienya. Currently reserved while a buyer completes payment.',
    features: SAMPLE_FEATURES,
    image: LAND_IMAGES.forest,
  },
  {
    id: 'oyibi-plot-1',
    title: 'Residential Plot — Oyibi',
    location: 'Oyibi',
    size: '70 × 100 ft',
    type: 'Residential plot',
    status: 'Available',
    description:
      'Sample listing. A standard residential plot in Oyibi, a quiet and fast-developing area off the Dodowa road.',
    features: SAMPLE_FEATURES,
    image: LAND_IMAGES.mistyHills,
  },
  {
    id: 'tema-25-serviced',
    title: 'Serviced Plot — Tema Community 25',
    location: 'Tema Community 25',
    size: '70 × 100 ft',
    type: 'Serviced plot',
    status: 'Sold',
    description:
      'Sample listing. A serviced plot in the well-known Tema Community 25 area. This sample plot is marked sold to show how sold plots appear.',
    features: SAMPLE_FEATURES,
    image: LAND_IMAGES.house,
  },
];

export const seedPosts: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'before-you-buy-land-ghana',
    title: '5 things to check before you buy land in Ghana',
    date: '2026-12-01',
    excerpt:
      'Sample post. A short checklist every buyer should run through before paying for a plot — documents, boundaries, access and payment terms.',
    body: [
      'Sample post. Buying land is one of the biggest decisions most people make. Before you pay anything, check the documents: the site plan, the indenture and the allocation letter. Ask to see them, and take them to a lawyer or surveyor you trust.',
      'Walk the land yourself. Check the boundaries, the road access, and whether the plot is in a waterway or a reserved area. A free site viewing is the simplest way to be sure — never buy a plot you have not seen.',
      'Agree the payment terms in writing. Know what the allocation fee covers, when allocation happens, and what happens if a payment is late. A clear written agreement protects both sides.',
      'Keep every receipt. Every payment — deposit, allocation, documentation — should come with a receipt in your name. File them together with your documents.',
      'When you are ready, talk to us. We will show you the land, explain the documents and agree a payment plan that works for you.',
    ],
  },
  {
    id: 'post-2',
    slug: 'shai-hills-vs-dawhenya',
    title: 'Shai Hills or Dawhenya: where should you buy your first plot?',
    date: '2026-11-24',
    excerpt:
      'Sample post. Two of our most popular areas, compared — access, growth, and what kind of buyer each one suits.',
    body: [
      'Sample post. Shai Hills and Dawhenya are two of the fastest-growing land markets around Tema, and buyers often ask which one is better. The honest answer is: it depends on what you want.',
      'Shai Hills suits buyers who want a quieter, greener setting with room to grow. Dawhenya suits buyers who want to be closer to the main road and the Tema corridor.',
      'Both areas offer registered, documented plots with flexible payment. The best way to choose is to visit both — book a free site viewing and see them for yourself.',
    ],
  },
  {
    id: 'post-4',
    slug: 'how-to-plan-your-first-site-viewing',
    title: 'How to plan your first site viewing',
    date: '2026-12-10',
    excerpt:
      'Sample post. A site viewing is free — and it is the most important step before you pay. Here is how to make the most of it.',
    body: [
      'Sample post. A site viewing costs you nothing, and it tells you more than any photo or description can. Before you book, decide what matters to you: how far you are willing to travel, what size of plot you need, and what your budget looks like.',
      'When you arrive, walk the plot yourself. Check the boundaries, look at the road that leads in, and notice what is around it — houses, farms, open land. Ask how the area looks when it rains, and whether the road stays passable.',
      'Bring someone you trust — a family member, a friend, or your surveyor. A second pair of eyes notices things you might miss, and a surveyor can confirm the boundaries on the spot.',
      'Ask questions and write the answers down. What is included in the price? When does allocation happen? What are the payment dates? If anything is unclear, ask again before you pay anything.',
      'After the viewing, take your time. A good plot will still be there tomorrow — and if it is not, there will be another one. Book your free viewing with us and see the land for yourself.',
    ],
  },
  {
    id: 'post-5',
    slug: 'buying-land-to-build-later',
    title: 'Buying land to build later: what to think about',
    date: '2026-12-09',
    excerpt:
      'Sample post. Not everyone builds straight away. If you are buying land now and building later, here is what to plan for.',
    body: [
      'Sample post. Many buyers purchase a plot now and build in a year or two. That can be a sensible plan — but only if you buy with the future in mind.',
      'First, think about access. A plot that is easy to reach today should still be easy to reach when the building materials arrive. Check the road, and ask whether it is used by heavy vehicles.',
      'Second, think about the neighbourhood. Is it growing, with new houses going up? A developing area usually means water, electricity and roads follow — ask us what is already in place and what is planned.',
      'Third, keep your documents safe and keep paying attention. Visit the plot from time to time, keep every receipt, and stay in touch with us. Your land should never be out of sight and out of mind.',
      'Finally, agree your payment plan before you buy. Spreading the cost over months makes a later build easier to plan. Talk to us about the 50% allocation plan and the car-swap option.',
    ],
  },
];

export const seedSettings: SiteSettings = {
  whatsappNumber: '',
  phone: '',
  email: '',
  instagram: 'https://www.instagram.com/westrakoproperties/',
  office: 'Greater Accra, Ghana',
};

export const seedStore: StoreData = {
  listings: seedListings,
  posts: seedPosts,
  enquiries: [],
  settings: seedSettings,
};

export function listingById(id: string, listings: Listing[]): Listing | undefined {
  return listings.find((l) => l.id === id);
}

export function postBySlug(slug: string, posts: BlogPost[]): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export const MAP_EMBED_URL =
  'https://maps.google.com/maps?q=Tema%2C%20Ghana&t=&z=11&ie=UTF8&iwloc=&output=embed';
