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
};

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
    id: 'post-3',
    slug: 'how-the-50-percent-plan-works',
    title: 'How the 50% allocation plan works',
    date: '2026-11-17',
    excerpt:
      'Sample post. Pay half, get allocated, then spread the rest over six months. Here is the plan, step by step.',
    body: [
      'Sample post. Our flexible installment plan is simple. You choose your plot, agree the price, and pay 50% to get allocated. Allocation means the plot is marked out in your name.',
      'The remaining 50% is spread over six months. You pay in monthly installments, and your documents are processed as payments complete.',
      'You can also swap a car for land under our car-swap offer — bring your car, we agree a value together, and the value counts towards your plot. Ask us for the details.',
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
