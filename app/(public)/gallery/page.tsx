'use client';

import { LAND_IMAGES } from '../../../lib/data';

const ITEMS = [
  { img: LAND_IMAGES.fieldSunset, caption: 'Open land at golden hour — sample photo' },
  { img: LAND_IMAGES.fieldRoad, caption: 'Access road through the site — sample photo' },
  { img: LAND_IMAGES.fieldGreen, caption: 'Greenfield plots ready for allocation — sample photo' },
  { img: LAND_IMAGES.sunsetField, caption: 'Acreage land, Dawhenya area — sample photo' },
  { img: LAND_IMAGES.countryRoad, caption: 'Road access to the site — sample photo' },
  { img: LAND_IMAGES.forest, caption: 'Natural surroundings — sample photo' },
  { img: LAND_IMAGES.mistyHills, caption: 'Hillside plots — sample photo' },
  { img: LAND_IMAGES.house, caption: 'What your plot can become — sample photo' },
  // Round 2B additions — all verified live (HTTP 200) on 10 Dec 2026.
  { img: LAND_IMAGES.mountainSun, caption: 'Hillside land at sunrise — sample photo' },
  { img: LAND_IMAGES.lakeHills, caption: 'Open land near the hills — sample photo' },
  { img: LAND_IMAGES.forestSun, caption: 'Green surroundings, sun through the trees — sample photo' },
  { img: LAND_IMAGES.houseDusk, caption: 'A finished home at dusk — sample photo' },
  { img: LAND_IMAGES.houseStreet, caption: 'A home on a residential street — sample photo' },
  { img: LAND_IMAGES.forestMist, caption: 'Natural bush surroundings — sample photo' },
];

export default function GalleryPage() {
  return (
    <section className="section">
      <div className="section-head">
        <p className="eyebrow">Gallery</p>
        <h2>Land, sites and handovers</h2>
        <p>
          Sample photos. Westrako will replace these with real photos of their land, site
          clearing and customer handovers.
        </p>
      </div>
      <div className="gallery-grid">
        {ITEMS.map((item) => (
          <div key={item.caption} className="gallery-item" style={{ backgroundImage: `url(${item.img})` }}>
            <span>{item.caption}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
