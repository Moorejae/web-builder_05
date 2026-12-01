export type TreatmentCategory = 'all' | 'bodywork' | 'facials' | 'bathhouse';

export interface BookableService {
  id: string;
  name: string;
  category: Exclude<TreatmentCategory, 'all'> | 'ritual';
  categoryLabel: string;
  durationMinutes: number;
  price: number;
  summary: string;
  protocolSteps: string[];
  botanicals: string;
  contraindicationNote: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
}

export interface ThermalStage {
  id: string;
  index: string;
  title: string;
  spaceName: string;
  temperatureC: number;
  temperatureF: number;
  recommendedMinutes: string;
  summary: string;
  physiologicalNote: string;
  image: string;
  imageAlt: string;
}

export interface HeroHotspot {
  id: string;
  number: string;
  title: string;
  quote: string;
  attribution: string;
  metricLabel: string;
  metricValue: string;
  xPercent: number;
  yPercent: number;
}

export interface TourStop {
  id: string;
  step: string;
  title: string;
  temperature: string;
  duration: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface EnhancementOption {
  id: string;
  name: string;
  durationMinutes: number;
  price: number;
  detail: string;
}

export interface GuestReflection {
  id: string;
  quote: string;
  guestName: string;
  role: string;
  serviceAttended: string;
}

export const SPA_IMAGES = {
  floatingIsland: '/src/assets/images/hero_floating_island_1796146628615.jpg',
  therapistPortrait: '/src/assets/images/therapist_portrait_1796146629222.jpg',
  basaltStoneFocus: '/src/assets/images/basalt_stone_focus_1796146629399.jpg',
  heroPool: '/src/assets/images/hero_thermal_bath_1796139667475.jpg',
  bodywork: '/src/assets/images/treatment_bodywork_1796139666866.jpg',
  facial: '/src/assets/images/treatment_facial_1796139668635.jpg',
  sauna: '/src/assets/images/circuit_sauna_1796139671058.jpg',
  teaLounge: '/src/assets/images/ritual_tea_lounge_1796139672125.jpg',
} as const;

export const HERO_HOTSPOTS: HeroHotspot[] = [
  {
    id: 'mineral-pool',
    number: '01',
    title: 'Mineral Soak Pool',
    quote:
      'Slow immersion in magnesium-rich basalt water softens guarded muscle tone — deeper calm, steadier breath, zero rush.',
    attribution: 'CLARA LINDHOLM, LEAD THERAPIST',
    metricLabel: 'Pool temperature',
    metricValue: '39°C',
    xPercent: 48,
    yPercent: 46,
  },
  {
    id: 'hinoki-bench',
    number: '02',
    title: 'Hinoki Dry Sauna',
    quote:
      'Unfinished Japanese cypress releases crisp phytoncides as dry cedar heat opens peripheral circulation before the plunge.',
    attribution: 'KENJI MORITA, THERMAL DIRECTOR',
    metricLabel: 'Sauna warmth',
    metricValue: '85°C',
    xPercent: 38,
    yPercent: 32,
  },
  {
    id: 'basalt-stones',
    number: '03',
    title: 'Heated River Basalt',
    quote:
      'Hand-honed volcanic basalt retains steady radiant warmth along the spine so fascia yields without forceful pressure.',
    attribution: 'CLARA LINDHOLM, LEAD THERAPIST',
    metricLabel: 'Stone warmth',
    metricValue: '46°C',
    xPercent: 64,
    yPercent: 54,
  },
  {
    id: 'cold-plunge',
    number: '04',
    title: 'Basalt Cold Plunge',
    quote:
      'Two calm minutes in still chilled water steadies vagal tone and clears travel fatigue without jarring adrenaline spikes.',
    attribution: 'KENJI MORITA, THERMAL DIRECTOR',
    metricLabel: 'Cold plunge',
    metricValue: '10°C',
    xPercent: 34,
    yPercent: 52,
  },
  {
    id: 'quiet-capacity',
    number: '05',
    title: 'Capped Quiet Entry',
    quote:
      'We cap every two-hour bath hall window at eighteen guests so you hear only water moving over dark stone.',
    attribution: 'MAREN BATHHOUSE STANDARD',
    metricLabel: 'Guests per window',
    metricValue: '18 max',
    xPercent: 51,
    yPercent: 64,
  },
];

export const SANCTUARY_TOUR_STOPS: TourStop[] = [
  {
    id: 'tour-pool',
    step: '01',
    title: 'The Basalt Mineral Hall',
    temperature: '39°C / 102°F',
    duration: '15–20 min soak',
    description:
      'Filtered magnesium and trace silica water framed by dark basalt walls and pale cedar clerestory windows.',
    image: SPA_IMAGES.heroPool,
    imageAlt: 'Minimalist basalt mineral pool with rising warm steam and pale cedar ceiling',
  },
  {
    id: 'tour-sauna',
    step: '02',
    title: 'Hinoki Cedar Dry Sauna',
    temperature: '85°C / 185°F',
    duration: '12–15 min heat',
    description:
      'Linear pale hinoki benches and volcanic stove stones overlooking a misty Pacific Northwest fern courtyard.',
    image: SPA_IMAGES.sauna,
    imageAlt: 'Minimalist pale hinoki cedar dry sauna with volcanic stone stove',
  },
  {
    id: 'tour-bodywork',
    step: '03',
    title: 'Private Bodywork Suites',
    temperature: '46°C basalt stones',
    duration: '75–90 min therapy',
    description:
      'Mineral plaster walls, unbleached raw linen, and botanical meadowfoam and fir oils prepared before arrival.',
    image: SPA_IMAGES.bodywork,
    imageAlt: 'Minimalist spa treatment suite with unbleached linen table and dark basalt stones',
  },
  {
    id: 'tour-lounge',
    step: '04',
    title: 'Moss Courtyard Rest Lounge',
    temperature: '21°C / 70°F',
    duration: '15–20 min integration',
    description:
      'Low ash wood daybeds facing our quiet rain garden with steeped roasted barley and nettle tea.',
    image: SPA_IMAGES.teaLounge,
    imageAlt: 'Quiet spa lounge daybed overlooking a misty green moss courtyard with ceramic tea set',
  },
];

export const TREATMENTS: BookableService[] = [
  {
    id: 'deep-basalt-bodywork',
    name: 'Warm Basalt & Myofascial Release',
    category: 'bodywork',
    categoryLabel: 'Bodywork',
    durationMinutes: 90,
    price: 215,
    summary:
      'Slow structural bodywork pairing hand-honed river basalt stones with sustained myofascial pressure along the spine, shoulders, and hips.',
    protocolSteps: [
      'Warm Douglas fir compress applied along the feet and lower back to settle breathing.',
      'Heated basalt stones soften dense fascia before slow forearm and thumb release work.',
      'Passive cervical traction and cranial stillness to close the session.',
    ],
    botanicals: 'Cold-pressed meadowfoam seed oil, Pacific silver fir, vetiver root',
    contraindicationNote: 'Not recommended during acute fever, recent surgery, or first-trimester pregnancy.',
    featured: true,
    image: SPA_IMAGES.bodywork,
    imageAlt: 'Minimalist spa treatment suite with unbleached linen table, dark basalt stones, and botanical oil bottle',
  },
  {
    id: 'botanical-barrier-facial',
    name: 'Mineral Clay & Sculptural Facial',
    category: 'facials',
    categoryLabel: 'Facials',
    durationMinutes: 75,
    price: 195,
    summary:
      'Restorative skin barrier therapy combining glacial mineral clay, buccal and lymphatic sculpting, and cold-pressed sea buckthorn.',
    protocolSteps: [
      'Double oil-and-hydrosol cleanse with warm damp linen compresses.',
      'Glacial silt mask to draw congestion without stripping lipid barriers.',
      'Intra-oral and jawline lymphatic sculpting followed by chilled stone recovery.',
    ],
    botanicals: 'Glacial marine clay, blue tansy hydrosol, cold-pressed sea buckthorn, squalane',
    contraindicationNote: 'Please pause prescription retinoids 72 hours prior to appointment.',
    featured: true,
    image: SPA_IMAGES.facial,
    imageAlt: 'Botanical skincare serum dropper, ceramic bowl with mineral clay, and eucalyptus sprig on limestone',
  },
  {
    id: 'thermal-bathhouse-pass',
    name: 'Two-Hour Thermal Circuit Entry',
    category: 'bathhouse',
    categoryLabel: 'Bathhouse',
    durationMinutes: 120,
    price: 85,
    summary:
      'Unhurried access to the 39°C mineral pool, 85°C hinoki dry sauna, eucalyptus steam room, 10°C cold plunge, and moss courtyard lounge.',
    protocolSteps: [
      'Check-in with robe, linen bath sheets, birch slippers, and locker key.',
      'Guided contrast rhythm: two to three cycles of heat, cold plunge, and horizontal rest.',
      'Complimentary electrolyte spring water and roasted barley tea throughout your visit.',
    ],
    botanicals: 'Steam-distilled silver eucalyptus, hinoki wood infusion, mineral bath salts',
    contraindicationNote: 'Swimwear required in all communal pools. Quiet conversation only inside the bath hall.',
  },
  {
    id: 'lymphatic-nervous-reset',
    name: 'Manual Lymphatic Drainage',
    category: 'bodywork',
    categoryLabel: 'Bodywork',
    durationMinutes: 75,
    price: 185,
    summary:
      'Rhythmic, feather-light directional therapy designed to reduce post-travel fluid retention, calm sympathetic tone, and support circulation.',
    protocolSteps: [
      'Diaphragmatic breath pacing and supraclavicular node opening.',
      'Sequence of light, rhythmic strokes across limbs, abdomen, and neck.',
      'Ten minutes of quiet supine integration under a weighted linen blanket.',
    ],
    botanicals: 'Unscented organic jojoba or light cypress-infused sesame oil on request',
    contraindicationNote: 'Please consult your physician first if managing active lymphatic or cardiac conditions.',
  },
  {
    id: 'cryo-herbal-recovery-facial',
    name: 'Chilled Stone & Cellular Hydration',
    category: 'facials',
    categoryLabel: 'Facials',
    durationMinutes: 60,
    price: 165,
    summary:
      'Focused redness-calming facial using chilled river jade rollers, oat beta-glucan infusion, and slow scalp decompression.',
    protocolSteps: [
      'Gentle chamomile milk cleanse and enzymatic rice polish.',
      'Chilled basalt and jade contour work to ease sinus and orbital tension.',
      'Ceramide mist and restorative neck and scalp massage.',
    ],
    botanicals: 'Colloidal oat extract, Roman chamomile, coastal kelp ferment',
    contraindicationNote: 'Formulated specifically for reactive, wind-exposed, or post-flight skin.',
  },
  {
    id: 'private-cedar-soak',
    name: 'Private Hinoki Soak Suite',
    category: 'bathhouse',
    categoryLabel: 'Bathhouse',
    durationMinutes: 60,
    price: 135,
    summary:
      'An enclosed cedar soaking room drawn fresh to 40°C with magnesium flakes and hinoki bark, complete with rain shower and daybed.',
    protocolSteps: [
      'Tub drawn to your preferred temperature immediately before arrival.',
      'Mineral salts and fresh conifer bundle steeped directly in the cedar vessel.',
      'Uninterrupted private hour with chilled spring water and warm towels.',
    ],
    botanicals: 'Zechstein magnesium flakes, shaved hinoki cypress, wild bergamot rind',
    contraindicationNote: 'Available for solo guests or pairs; priced per suite guest count.',
  },
];

export const RITUALS: BookableService[] = [
  {
    id: 'three-hour-reset-ritual',
    name: 'The Three-Hour Reset',
    category: 'ritual',
    categoryLabel: 'Half-Day Ritual',
    durationMinutes: 180,
    price: 295,
    summary:
      'Begins with 90 minutes in the communal thermal circuit to soften muscle tone, followed by our 90-minute Warm Basalt & Myofascial Release and seasonal tea in the courtyard lounge.',
    protocolSteps: [
      '90-minute unhurried Thermal Circuit immersion (pool, sauna, cold plunge).',
      '90-minute Warm Basalt & Myofascial Release in a private treatment room.',
      'Seasonal nettle & ginger tea service on the moss-view daybed.',
    ],
    botanicals: 'Pacific silver fir, mineral bath salts, wildcrafted nettle and roasted ginger',
    contraindicationNote: 'Arrive 15 minutes ahead of your start window to change without haste.',
    image: SPA_IMAGES.teaLounge,
    imageAlt: 'Quiet spa lounge daybed overlooking a misty green moss courtyard with ceramic tea set on basalt table',
  },
  {
    id: 'twilight-soak-and-facial',
    name: 'Evening Quiet Soak & Barrier Facial',
    category: 'ritual',
    categoryLabel: 'Half-Day Ritual',
    durationMinutes: 165,
    price: 270,
    summary:
      'Designed for late afternoon decompression: 90 minutes of candlelit mineral bathing paired with our 75-minute Mineral Clay & Sculptural Facial.',
    protocolSteps: [
      '90-minute thermal circuit at dusk as architectural lighting dims across the pool.',
      '75-minute Mineral Clay & Sculptural Facial with buccal tension release.',
      'Take-home 15ml chamomile hydrosol mist for evening skincare.',
    ],
    botanicals: 'Glacial marine clay, blue tansy, coastal sea buckthorn, silver eucalyptus',
    contraindicationNote: 'Evening windows fill quickly on Fridays and weekends.',
    image: SPA_IMAGES.heroPool,
    imageAlt: 'Calm dark mineral bathhouse pool with warm steam and cedar ceiling in soft overcast light',
  },
];

export const ALL_BOOKABLE_SERVICES: BookableService[] = [...TREATMENTS, ...RITUALS];

export const ENHANCEMENTS: EnhancementOption[] = [
  {
    id: 'scalp-oil',
    name: 'Warm Rosemary Scalp Oil',
    durationMinutes: 15,
    price: 35,
    detail: 'Slow cranial brushing and warm botanical oil infusion.',
  },
  {
    id: 'private-suite-upgrade',
    name: 'Private Cedar Lounge Extension',
    durationMinutes: 30,
    price: 65,
    detail: 'Thirty uninterrupted minutes on a private daybed after bodywork.',
  },
  {
    id: 'herbal-tea-tray',
    name: 'Seasonal Tea & Broth Service',
    durationMinutes: 0,
    price: 20,
    detail: 'Steeped roasted barley tea and mineral shiitake dashi.',
  },
  {
    id: 'basalt-foot-soak',
    name: 'Warm Magnesium Foot Soak',
    durationMinutes: 15,
    price: 30,
    detail: 'Mineral copper basin soak and volcanic pumice exfoliation.',
  },
];

export const THERMAL_STAGES: ThermalStage[] = [
  {
    id: 'heat',
    index: '01',
    title: 'Heat Immersion',
    spaceName: 'Hinoki Dry Sauna & Eucalyptus Steam',
    temperatureC: 85,
    temperatureF: 185,
    recommendedMinutes: '12 – 15 min',
    summary:
      'Begin with dry cedar heat or dense herbal steam. Slow nasal breathing elevates core temperature steadily and opens peripheral circulation.',
    physiologicalNote:
      'Vasodilation increases skin and muscle blood flow while prompting deep perspiration and neuromuscular release.',
    image: SPA_IMAGES.sauna,
    imageAlt: 'Minimalist pale hinoki cedar dry sauna with volcanic stone stove and narrow forest window',
  },
  {
    id: 'cold',
    index: '02',
    title: 'Cold Plunge',
    spaceName: 'Honed Basalt Cold Basin',
    temperatureC: 10,
    temperatureF: 50,
    recommendedMinutes: '1 – 3 min',
    summary:
      'Rinse briefly under cool rain showers, then step into still 10°C water up to the collarbone. Let the initial exhale lengthen before stepping out.',
    physiologicalNote:
      'Brief cold immersion drives crisp vasoconstriction, steadies vagal tone, and clears mental fog without adrenaline spikes.',
    image: SPA_IMAGES.heroPool,
    imageAlt: 'Dark honed basalt indoor thermal water basin framed by timber ceiling and misty forest glass wall',
  },
  {
    id: 'rest',
    index: '03',
    title: 'Mineral Rest',
    spaceName: 'Moss Courtyard Quiet Lounge',
    temperatureC: 21,
    temperatureF: 70,
    recommendedMinutes: '15 – 20 min',
    summary:
      'Wrap in dry linen, recline facing the rain garden, and replenish with spring water or barley tea. Rest is where the thermal contrast integrates.',
    physiologicalNote:
      'Heart rate settles below baseline during post-contrast stillness, deepening parasympathetic recovery before a second cycle.',
    image: SPA_IMAGES.teaLounge,
    imageAlt: 'Ash wood daybed with charcoal linen throw and stoneware teapot beside misty moss courtyard window',
  },
];

export const GUEST_REFLECTIONS: GuestReflection[] = [
  {
    id: 'reflection-1',
    quote:
      'After two weeks of back-to-back flights, ninety minutes of basalt work and two rounds in the cold plunge left my shoulders genuinely drop-loose for the first time all winter.',
    guestName: 'Hannah Lindholm',
    role: 'Principal Architect, Studio North',
    serviceAttended: 'The Three-Hour Reset',
  },
  {
    id: 'reflection-2',
    quote:
      'Capping entry at eighteen people changes everything. You hear water moving over stone and nothing else—no rushed turnover, no background playlist competing for your attention.',
    guestName: 'David Okafor',
    role: 'Pediatric Emergency Physician, OHSU',
    serviceAttended: 'Two-Hour Thermal Circuit Entry',
  },
  {
    id: 'reflection-3',
    quote:
      'The sculptural facial cleared jaw clenching I did not realize I was carrying. My skin stayed calm and hydrated through an entire dry week in Denver.',
    guestName: 'Mei-Ling Zhou',
    role: 'Editorial Director, Pacific Press',
    serviceAttended: 'Mineral Clay & Sculptural Facial',
  },
];

export const TIME_SLOTS = ['09:00', '11:30', '14:00', '16:30', '19:00'] as const;
