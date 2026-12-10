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
