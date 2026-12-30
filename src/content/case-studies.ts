import type { CaseStudy } from '@/types/content';

// -- NCB Pinnacle Long Service Awards --------------------------------
import ncbPinnacleHero from '@/assets/media/case-studies/ncb-pinnacle-long-service-awards/01-hero.avif';
import ncbPinnacleNb from '@/assets/media/case-studies/ncb-pinnacle-long-service-awards/02-nb-installation.avif';
import ncbPinnacleArch from '@/assets/media/case-studies/ncb-pinnacle-long-service-awards/03-arrival-arch.avif';
import ncbPinnacleTable from '@/assets/media/case-studies/ncb-pinnacle-long-service-awards/04-guest-table.avif';

// -- NCB Capital Markets Winning -------------------------------------
import ncbCapHero from '@/assets/media/case-studies/ncb-capital-markets-winning/01-hero.avif';
import ncbCapPlenary from '@/assets/media/case-studies/ncb-capital-markets-winning/02-plenary.avif';
import ncbCapLunch from '@/assets/media/case-studies/ncb-capital-markets-winning/03-lunch.avif';
import ncbCapEntrance from '@/assets/media/case-studies/ncb-capital-markets-winning/04-winning-entrance.avif';
import ncbCapBoxingLounge from '@/assets/media/case-studies/ncb-capital-markets-winning/05-boxing-lounge.avif';
import ncbCapWinStage from '@/assets/media/case-studies/ncb-capital-markets-winning/06-win-stage.avif';

// -- NCB Champions ---------------------------------------------------
import ncbChampHero from '@/assets/media/case-studies/ncb-champions/01-hero.avif';
import ncbChampLockers from '@/assets/media/case-studies/ncb-champions/02-lockers.avif';
import ncbChampHallway from '@/assets/media/case-studies/ncb-champions/03-hallway.avif';

// -- Wisynco Eco Club ------------------------------------------------
import wisyncoHero from '@/assets/media/case-studies/wisynco-eco-club/01-hero.avif';

// -- Bigga Share With Care -------------------------------------------
import biggaHero from '@/assets/media/case-studies/bigga-share-with-care/01-hero.avif';

// -- Geddes Refrigeration (GRL), Cool Fi Di Summer --------------------
import grlHero from '@/assets/media/case-studies/grl-cool-fi-di-summer/01-hero.avif';
import geddesHero from '@/assets/media/case-studies/geddes-refrigeration-summer-sale/01-hero.avif';
import geddesGlacier from '@/assets/media/case-studies/geddes-refrigeration-summer-sale/02-glacier-ad.avif';

// -- Single-hero studies ---------------------------------------------
import mcintoshHero from '@/assets/media/case-studies/mcintosh-bedding-showroom/01-hero.avif';
import hampdenHero from '@/assets/media/case-studies/hampden-estate-activation/01-hero.avif';
import cargoHero from '@/assets/media/case-studies/cargo-caribbean-airlines/01-hero.avif';

export const CASE_STUDIES = [
  {
    slug: 'ncb-pinnacle-long-service-awards',
    client: 'NCB',
    title: 'NCB Pinnacle Long Service Awards',
    summary:
      'Full-house corporate awards experience honouring three decades of NCB service, engineered end-to-end from arrival arch to plated dinner.',
    year: 2024,
    tags: ['Event Production', 'Bespoke Catering', 'Stage & Booth Build'],
    metrics: [
      { label: 'Honourees', value: '500+' },
      { label: 'Show flow', value: 'Zero re-cues' },
      { label: 'Guest journey', value: 'Arrival \u2192 strike' },
    ],
    challenge:
      'Recognise decades of NCB employee service in a single evening at a scale that reflects Jamaica\u2019s largest financial institution, without letting logistics puncture the moment for any honouree.',
    approach: [
      'Bespoke arrival arch and wayfinding to signal the event tier from the driveway.',
      'Custom stage build with NCB brand system integrated into scenic and lighting.',
      'Plated three-course dinner with dietary-accommodating menu design.',
      'Rehearsed show-call flow synchronised with award reveals and video packages.',
    ],
    result:
      'A tightly-produced evening delivered without visible re-cues, hosting 500+ honourees and executive leadership with the presentational tier of the NCB flagship brand.',
    hero: {
      src: ncbPinnacleHero,
      alt: 'NCB Pinnacle Long Service Awards main stage produced by MEC Inc.',
    },
    gallery: [
      { src: ncbPinnacleNb, alt: 'Custom NB installation piece for NCB Pinnacle Awards.' },
      { src: ncbPinnacleArch, alt: 'Illuminated arrival arch welcoming Pinnacle honourees.' },
      { src: ncbPinnacleTable, alt: 'Plated guest table styled for the Pinnacle dinner.' },
    ],
    featured: true,
  },
  {
    slug: 'ncb-capital-markets-winning',
    client: 'NCB Capital Markets',
    title: 'NCB Capital Markets: The Business of Winning',
    summary:
      'Two-day investor and client symposium combining plenary staging, breakout hospitality and executive dining under one production umbrella.',
    year: 2024,
    tags: ['Event Production', 'Bespoke Catering'],
    metrics: [
      { label: 'Duration', value: '2 days' },
      { label: 'Formats', value: 'Plenary + breakouts' },
      { label: 'Service tiers', value: '3 hospitality bands' },
    ],
    challenge:
      'Deliver an investor-grade symposium that oscillates between formal keynote, interactive breakouts and executive hospitality without visible transitions.',
    approach: [
      'Modular plenary staging with quick-change scenic for panel transitions.',
      'Tiered hospitality: barista lounge, working lunch and executive dining.',
      'Dedicated show-caller across all rooms to protect programme timing.',
    ],
    result:
      'A two-day programme delivered on schedule across every format (keynote, breakout and hospitality) with unified brand presence throughout.',
    hero: {
      src: ncbCapHero,
      alt: 'NCB Capital Markets \u201cThe Business of Winning\u201d symposium plenary produced by MEC.',
    },
    gallery: [
      { src: ncbCapPlenary, alt: '\u201cCustomer Obsession\u201d plenary stage with blue-and-gold guest tables for NCB Capital Markets.' },
      { src: ncbCapEntrance, alt: '\u201cWINNING\u201d championship-belt entrance with boxer cut-outs for the NCB Capital Markets symposium.' },
      { src: ncbCapBoxingLounge, alt: 'Boxing-ring themed lounge with an NCB Capital Markets podium.' },
      { src: ncbCapWinStage, alt: '\u201cWIN\u201d stage set with a roped ring edge for the NCB Capital Markets symposium.' },
      { src: ncbCapLunch, alt: 'Working lunch set with a turf wall, boxing-glove accents and yellow linen for NCB Capital Markets.' },
    ],
    featured: true,
  },
  {
    slug: 'ncb-champions',
    client: 'NCB',
    title: 'NCB Champions',
    summary:
      'High-energy internal recognition experience for top-performing NCB staff, including a purpose-built brand lounge and immersive stage set.',
    year: 2023,
    tags: ['Event Production', 'Stage & Booth Build'],
    metrics: [
      { label: 'Audience', value: 'Top performers' },
      { label: 'Build', value: 'Custom brand lounge' },
      { label: 'Stage', value: 'Immersive scenic' },
    ],
    challenge:
      'Give NCB\u2019s highest-performing staff a night that felt earned, with production tier that read premium the moment they walked in.',
    approach: [
      'Custom-built branded lounge for pre-show hospitality and photography.',
      'Immersive main stage with integrated lighting and video content.',
      'Show-flow tuned for energetic recognition of individual honourees.',
    ],
    result:
      'A recognition event that met NCB\u2019s internal brand bar and left the winning cohort with a clear sense of the investment being made in them.',
    hero: { src: ncbChampHero, alt: 'NCB Summit \u201cCHAMPIONS\u201d arch and branded riser built by MEC.' },
    gallery: [
      { src: ncbChampLockers, alt: 'NCB \u201cStronger Together\u201d football locker installation.' },
      { src: ncbChampHallway, alt: 'NCB Summit branded hallway runner and wall graphics.' },
    ],
    featured: false,
  },
  {
    slug: 'wisynco-eco-club',
    client: 'Wisynco',
    title: 'Wisynco Eco Club: nationwide schools programme',
    summary:
      'Multi-year strategic marketing programme mobilising Jamaican schools around recycling, built from positioning to on-the-ground collection days.',
    year: 2024,
    tags: ['Strategic Marketing', 'Event Production'],
    metrics: [
      { label: 'Reach', value: 'Nationwide' },
      { label: 'Format', value: 'Always-on programme' },
      { label: 'Partners', value: 'Ministry-backed' },
    ],
    challenge:
      'Turn Wisynco\u2019s environmental commitment into a programme the next generation would actually participate in, not a one-off campaign that vanishes with the media buy.',
    approach: [
      'Programme positioning and identity built for repeated seasonal activation.',
      'School enrolment kit, teacher-facing collateral and student-facing content.',
      'On-the-ground collection days delivered as branded live events.',
    ],
    result:
      'An always-on schools programme with sustained enrolment year-over-year and a defensible impact narrative for Wisynco\u2019s sustainability reporting.',
    partners: ['Ministry of Education, Youth and Information'],
    hero: {
      src: wisyncoHero,
      alt: 'Bags of collected recyclables beside a Wisynco ECO flag in a school courtyard.',
    },
    // Deck gallery photos are ~300px; Real-ESRGAN altered the students' faces
    // and the kiosk lettering at both x4 and x2, so the study ships hero-only.
    gallery: [],
    featured: true,
  },
  {
    slug: 'bigga-share-with-care',
    client: 'Bigga',
    title: 'Bigga \u201cShare With Care\u201d',
    summary:
      'Purpose-led campaign for the Bigga soft drink brand, combining influencer storytelling, community partners and street-level outreach.',
    year: 2024,
    tags: ['Strategic Marketing'],
    metrics: [
      { label: 'Channels', value: 'Influencers + activations' },
      { label: 'Partners', value: 'Community NGOs' },
      { label: 'Focus', value: 'Purpose narrative' },
    ],
    challenge:
      'Give a mainstream FMCG brand credible standing in a purpose conversation without letting it read as opportunistic.',
    approach: [
      'Cast influencer voices already known for the cause, not paid endorsements.',
      'Partnered with grassroots NGOs so the campaign had a real distribution mechanism.',
      'Produced outreach days where the brand showed up alongside partners, not in front of them.',
    ],
    result:
      'A campaign that landed the purpose message without brand tension, and gave partner NGOs measurable amplification of their own outreach.',
    hero: { src: biggaHero, alt: 'Students watching the Bigga schools-tour stage and screen.' },
    heroIsSmall: true,
    // The 230px interview photo failed upscale review (faces, logo lettering).
    gallery: [],
    featured: true,
  },
  {
    slug: 'grl-cool-fi-di-summer',
    client: 'Geddes Refrigeration (GRL)',
    title: 'Geddes Refrigeration: Cool Fi Di Summer',
    summary:
      'Summer campaign for Geddes Refrigeration (GRL), selling air conditioning with one Jamaican line and people enjoying the cool at home.',
    year: 2024,
    tags: ['Strategic Marketing'],
    metrics: [
      { label: 'Season', value: 'Summer' },
      { label: 'Offer', value: 'Sale on all AC units' },
      { label: 'Audience', value: 'Homes and businesses' },
    ],
    challenge:
      'Give an air-conditioning sale a personality of its own at the time of year when every retailer is advertising.',
    approach: [
      'Built the campaign around one Jamaican line, \u201cCool Fi Di Summer\u201d, set as an icy wordmark.',
      'Led the sale adverts with people relaxing at home, and gave the Glacier range its own product advert.',
      'Put the one-hour service response guarantee on the sale adverts.',
    ],
    result:
      'A set of adverts tied together by the GRL purple, the contact strip and the service badges, so each one is recognisably Geddes.',
    hero: { src: grlHero, alt: '\u201cCool Fi Di Summer\u201d advert for Geddes Refrigeration featuring a couple at home.', focal: '50% 12%' },
    // Other creatives failed upscale review (altered faces and small lettering).
    gallery: [
      { src: geddesHero, alt: 'Geddes Refrigeration \u201cSummer Sale on all AC units\u201d advert.' },
      { src: geddesGlacier, alt: 'GRL Glacier air-conditioner advert.' },
    ],
    featured: false,
  },
  {
    slug: 'mcintosh-bedding-booth',
    client: 'McIntosh Bedding',
    title: 'McIntosh Bedding: exhibition booth',
    summary:
      'Exhibition booth for McIntosh Bedding Company, built like a small bedroom showroom so visitors could see the M-Bed range made up.',
    year: 2023,
    tags: ['Stage & Booth Build'],
    metrics: [
      { label: 'Format', value: 'Exhibition booth' },
      { label: 'On display', value: 'M-Bed Collection' },
    ],
    challenge:
      'Show full-size beds on an exhibition floor without the stand looking like a stockroom.',
    approach: [
      'Laid the booth out as a bedroom, with made-up beds, a bench and framed wall art.',
      'Ran the company name across the full width of the fascia.',
      'Used a lit column to mark out the M-Bed Collection, with product details on the back wall.',
    ],
    result:
      'An open, branded booth that let visitors walk up to the beds and compare them side by side.',
    hero: {
      src: mcintoshHero,
      alt: 'McIntosh Bedding Company booth with M-Bed display beds, built by MEC.',
    },
    gallery: [],
    featured: false,
  },
  {
    slug: 'hampden-estate-activation',
    client: 'Hampden Estate',
    title: 'Hampden Estate: branded bar booth',
    summary:
      'Illuminated bar booth for Hampden Estate, with a floral wall and timber counter for serving guests after dark.',
    year: 2023,
    tags: ['Stage & Booth Build', 'Event Production'],
    metrics: [
      { label: 'Format', value: 'Bar booth' },
      { label: 'Setting', value: 'Outdoor, evening' },
    ],
    challenge:
      'Give the Hampden name a presence guests could find at night, and a proper bar to gather around.',
    approach: [
      'Set the estate\u2019s name in lit letters above the entrance, so the booth works as its own sign.',
      'Dressed the back wall in flowers to give guests a natural photo spot.',
      'Built a branded timber counter with bottle display behind it.',
    ],
    result:
      'A self-contained branded bar that reads clearly from a distance and still feels warm up close.',
    hero: {
      src: hampdenHero,
      alt: 'Illuminated Hampden Estate bar booth with a floral wall, built by MEC.',
    },
    gallery: [],
    featured: false,
  },
  {
    slug: 'cargo-caribbean-airlines',
    client: 'Caribbean Airlines',
    title: 'Caribbean Airlines Cargo',
    summary:
      'Brand communications programme for Caribbean Airlines Cargo, developing B2B positioning for the airline\u2019s freight service.',
    year: 2024,
    tags: ['Strategic Marketing'],
    metrics: [
      { label: 'Audience', value: 'B2B freight buyers' },
      { label: 'Scope', value: 'Positioning + comms' },
    ],
    challenge:
      'Give Caribbean Airlines Cargo a distinct B2B voice, separate from the passenger brand, that would land with freight buyers.',
    approach: [
      'B2B-specific positioning built from freight-buyer language, not passenger marketing.',
      'Communications templates the internal team could pick up and continue running.',
    ],
    result:
      'A defensible B2B identity for the cargo service, handed over with the tools for the client to operate it independently.',
    hero: {
      src: cargoHero,
      alt: 'Caribbean Airlines Cargo \u201cExperience Greater Shipping Possibilities\u201d booth built by MEC.',
    },
    gallery: [],
    featured: false,
  },
] as const satisfies readonly CaseStudy[];

export const FEATURED_CASE_STUDIES = CASE_STUDIES.filter((c) => c.featured);
