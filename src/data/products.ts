export type ProductCategory = 'Smartphones' | 'Tablets' | 'Laptops' | 'Audio' | 'Accessories';

export interface ProductFinish {
  id: string;
  name: string;
  hex: string;
}

export interface StorageOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ProductSpecs {
  display: string;
  silicon: string;
  cameraOrAudio: string;
  battery: string;
  connectivity: string;
  weight: string;
}

export type VectorRenderType = 'compact_tablet' | 'smartphone_lite' | 'studio_buds' | 'gan_dock';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  subtitle: string;
  description: string;
  basePrice: number;
  availability: 'In Stock' | 'Ships in 24h' | 'Limited Run';
  image?: string;
  vectorRender?: VectorRenderType;
  finishes: ProductFinish[];
  storageOptions: StorageOption[];
  specs: ProductSpecs;
  inBox: string[];
  featured?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: ProductCategory;
  finish: ProductFinish;
  storage: StorageOption;
  carePlan: boolean;
  unitPrice: number;
  quantity: number;
  image?: string;
  vectorRender?: VectorRenderType;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  paymentMethod: 'card' | 'cod';
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  status: 'Confirmed — Preparing Shipment' | 'Dispatched';
}

export const HERO_IMAGE = '/src/assets/images/hero_flagship_devices_1797411802951.jpg';

export const CARE_PLAN_PRICE = 129;

export const PRODUCTS: Product[] = [
  {
    id: 'kestrel-phone-1-pro',
    slug: 'kestrel-one-pro',
    name: 'Kestrel One Pro',
    category: 'Smartphones',
    subtitle: '6.7" LTPO OLED · Grade-5 Titanium · 50MP Periscope',
    description:
      'Milled from solid aerospace titanium with a 1–120Hz adaptive OLED canvas, triple optically stabilized lenses, and an all-day silicon-carbon cell.',
    basePrice: 1099,
    availability: 'In Stock',
    image: '/src/assets/images/product_smartphone_pro_1797411804767.jpg',
    featured: true,
    finishes: [
      { id: 'natural-ti', name: 'Natural Titanium', hex: '#9A9892' },
      { id: 'obsidian', name: 'Obsidian Slate', hex: '#232428' },
      { id: 'cobalt', name: 'Cobalt Oxide', hex: '#24457B' },
    ],
    storageOptions: [
      { id: '256gb', label: '256 GB', priceDelta: 0 },
      { id: '512gb', label: '512 GB', priceDelta: 150 },
      { id: '1tb', label: '1 TB', priceDelta: 350 },
    ],
    specs: {
      display: '6.7" 120Hz LTPO OLED (3120 × 1440)',
      silicon: 'K4 Neural Silicon (3nm, 12-core NPU)',
      cameraOrAudio: '50MP Main + 48MP 5× Optical + 48MP Ultra',
      battery: '5,100 mAh · 45W Wired / 25W MagCharge',
      connectivity: '5G mmWave, Wi-Fi 7, USB-C 3.2 Gen 2',
      weight: '198 g',
    },
    inBox: ['Kestrel One Pro', 'Braided USB-C 240W Cable', 'SIM Ejector Tool'],
  },
  {
    id: 'kestrel-slate-13',
    slug: 'kestrel-slate-pro-13',
    name: 'Kestrel Slate Pro 13',
    category: 'Tablets',
    subtitle: '13.0" Tandem OLED · 5.1mm Unibody · Precision Stylus Ready',
    description:
      'Engineered for CAD review, editorial color grading, and distraction-free reading. Dual-layer OLED delivers 1,600 nits sustained HDR in a 5.1mm aluminum chassis.',
    basePrice: 1199,
    availability: 'In Stock',
    image: '/src/assets/images/product_tablet_studio_1797411804006.jpg',
    featured: true,
    finishes: [
      { id: 'space-silver', name: 'Space Silver', hex: '#D0D3D8' },
      { id: 'graphite', name: 'Anodized Graphite', hex: '#383A40' },
    ],
    storageOptions: [
      { id: '256gb', label: '256 GB', priceDelta: 0 },
      { id: '512gb', label: '512 GB', priceDelta: 200 },
      { id: '1tb', label: '1 TB', priceDelta: 450 },
    ],
    specs: {
      display: '13.0" Tandem OLED 120Hz (2880 × 1920)',
      silicon: 'K4 Max Desktop-Class 10-Core CPU',
      cameraOrAudio: 'Quad Studio Array · 12MP Landscape Cam',
      battery: '10,400 mAh · Up to 14 hrs active canvas',
      connectivity: 'Wi-Fi 7, 5G eSIM Optional, Thunderbolt 4',
      weight: '568 g',
    },
    inBox: ['Kestrel Slate Pro 13', 'Magnetic Stylus (Gen 2)', 'USB-C Charge Cable'],
  },
  {
    id: 'kestrel-fold-x',
    slug: 'kestrel-fold-x',
    name: 'Kestrel Fold X',
    category: 'Smartphones',
    subtitle: '7.8" Dual Canvas · Zero-Gap Steel Hinge · Split-Screen OS',
    description:
      'A pocketable flagship smartphone that unfolds into a pocket tablet. Machined liquid-metal hinge rated to 400,000 cycles with virtually invisible crease geometry.',
    basePrice: 1599,
    availability: 'Limited Run',
    image: '/src/assets/images/product_smartphone_fold_1797411805758.jpg',
    featured: true,
    finishes: [
      { id: 'matte-obsidian', name: 'Matte Obsidian', hex: '#1B1C20' },
      { id: 'raw-steel', name: 'Brushed Steel', hex: '#888B91' },
    ],
    storageOptions: [
      { id: '512gb', label: '512 GB', priceDelta: 0 },
      { id: '1tb', label: '1 TB', priceDelta: 250 },
    ],
    specs: {
      display: '7.8" Inner + 6.4" Cover 120Hz AMOLED',
      silicon: 'K4 Neural Silicon · 16 GB LPDDR5X',
      cameraOrAudio: '50MP Main OIS + 3× Telephoto + 12MP Ultra',
      battery: '5,400 mAh Dual-Cell · 65W Fast Charge',
      connectivity: 'Dual-SIM 5G, Wi-Fi 7, UWB, USB-C 3.2',
      weight: '234 g',
    },
    inBox: ['Kestrel Fold X', 'Aramid Fiber Slim Shell', 'Braided USB-C Cable'],
  },
  {
    id: 'kestrel-book-14',
    slug: 'kestrel-book-14',
    name: 'Kestrel Book 14',
    category: 'Laptops',
    subtitle: '14.2" Reference Display · 22h Battery · CNC Aluminum',
    description:
      'Silent fanless acoustics paired with workstation throughput. Features full-size SDXC, dual Thunderbolt 4 ports, and a calibrated 100% P3 mini-LED panel.',
    basePrice: 1649,
    availability: 'In Stock',
    image: '/src/assets/images/product_laptop_workstation_1797411806211.jpg',
    featured: true,
    finishes: [
      { id: 'anodized-silver', name: 'Anodized Silver', hex: '#D6D8DC' },
      { id: 'slate-black', name: 'Carbon Slate', hex: '#26282C' },
    ],
    storageOptions: [
      { id: '512gb', label: '512 GB NVMe', priceDelta: 0 },
      { id: '1tb', label: '1 TB NVMe', priceDelta: 200 },
      { id: '2tb', label: '2 TB NVMe', priceDelta: 500 },
    ],
    specs: {
      display: '14.2" 3K Mini-LED 120Hz (1,600 nits peak)',
      silicon: 'K4 Max 12-Core · 24 GB Unified Memory',
      cameraOrAudio: '1080p Studio Sensor · 6-Speaker Force-Cancel',
      battery: '76 Wh · Up to 22 hrs video / 16 hrs compile',
      connectivity: '2× Thunderbolt 4, HDMI 2.1, SDXC, Wi-Fi 7',
      weight: '1,380 g',
    },
    inBox: ['Kestrel Book 14', '96W GaN Power Adapter', '2m Mag-Latch USB-C Cable'],
  },
  {
    id: 'kestrel-reference-cans',
    slug: 'kestrel-reference-headphones',
    name: 'Kestrel Reference ANC',
    category: 'Audio',
    subtitle: '40mm Beryllium Drivers · Lossless USB-C DAC · -46dB ANC',
    description:
      'Over-ear acoustic isolation crafted with brushed aluminum earcups and breathable lambskin-feel cushions. Supports 24-bit/96kHz wired USB-C studio monitoring.',
    basePrice: 449,
    availability: 'In Stock',
    image: '/src/assets/images/product_audio_headphones_1797411806468.jpg',
    featured: true,
    finishes: [
      { id: 'raw-aluminum', name: 'Raw Aluminum', hex: '#B8BCC2' },
      { id: 'slate-grey', name: 'Slate Grey', hex: '#4B4E54' },
    ],
    storageOptions: [
      { id: 'standard', label: 'Standard Edition', priceDelta: 0 },
      { id: 'studio-kit', label: 'With Balanced Cable', priceDelta: 60 },
    ],
    specs: {
      display: '40mm Dynamic Beryllium-Coated Transducers',
      silicon: 'Dual-Core DSP · Adaptive 8-Mic ANC',
      cameraOrAudio: 'aptX Lossless, LDAC, 24-bit/96kHz USB-C',
      battery: '48 hrs ANC On · 5 min charge = 5 hrs',
      connectivity: 'Bluetooth 5.4 Multipoint, USB-C, 3.5mm',
      weight: '286 g',
    },
    inBox: ['Kestrel Reference ANC', 'Hardshell Felt Travel Case', 'USB-C & 3.5mm Cables'],
  },
  {
    id: 'kestrel-slate-mini-9',
    slug: 'kestrel-slate-mini-9',
    name: 'Kestrel Slate Mini 9',
    category: 'Tablets',
    subtitle: '8.9" 120Hz Field Tablet · 310g · Cellular 5G Ready',
    description:
      'Designed for field notes, e-reading, and one-handed mobile workflows. Packs flagship silicon and low-latency stylus support into an 8.9-inch magnesium-aluminum frame.',
    basePrice: 599,
    availability: 'Ships in 24h',
    vectorRender: 'compact_tablet',
    finishes: [
      { id: 'silver', name: 'Mist Silver', hex: '#D4D7DC' },
      { id: 'cobalt', name: 'Cobalt Blue', hex: '#1D4ED8' },
      { id: 'graphite', name: 'Graphite', hex: '#2F3136' },
    ],
    storageOptions: [
      { id: '128gb', label: '128 GB', priceDelta: 0 },
      { id: '256gb', label: '256 GB', priceDelta: 100 },
      { id: '512gb', label: '512 GB', priceDelta: 250 },
    ],
    specs: {
      display: '8.9" 120Hz Anti-Reflective IPS (2560 × 1600)',
      silicon: 'K4 Neural Silicon (8-Core)',
      cameraOrAudio: 'Stereo Landscape Speakers · 12MP Wide',
      battery: '6,400 mAh · Up to 11 hrs mixed use',
      connectivity: 'Wi-Fi 7, Optional 5G eSIM, USB-C 3.2',
      weight: '310 g',
    },
    inBox: ['Kestrel Slate Mini 9', 'USB-C Braided Cable', '20W Compact Brick'],
  },
  {
    id: 'kestrel-phone-air',
    slug: 'kestrel-one-air',
    name: 'Kestrel One Air',
    category: 'Smartphones',
    subtitle: '6.3" Compact OLED · 6.2mm Feather Chassis · Clean OS',
    description:
      'Everything essential in a pocket-friendly 6.3-inch profile. Unlocked globally with dual eSIM, ceramic shield glass, and five years of guaranteed security releases.',
    basePrice: 699,
    availability: 'In Stock',
    vectorRender: 'smartphone_lite',
    finishes: [
      { id: 'chalk', name: 'Chalk White', hex: '#EAECEF' },
      { id: 'slate', name: 'Dark Slate', hex: '#27292E' },
      { id: 'sage-silver', name: 'Alloy Sage', hex: '#8F9B95' },
    ],
    storageOptions: [
      { id: '128gb', label: '128 GB', priceDelta: 0 },
      { id: '256gb', label: '256 GB', priceDelta: 80 },
    ],
    specs: {
      display: '6.3" 120Hz OLED (2640 × 1200)',
      silicon: 'K4 Efficiency Silicon (4nm)',
      cameraOrAudio: '50MP OIS Main + 12MP Ultrawide',
      battery: '4,500 mAh · 35W Fast Charge',
      connectivity: '5G Sub-6, Wi-Fi 6E, NFC, USB-C',
      weight: '164 g',
    },
    inBox: ['Kestrel One Air', 'USB-C to USB-C Cable', 'SIM Tool'],
  },
  {
    id: 'kestrel-buds-studio',
    slug: 'kestrel-buds-pro',
    name: 'Kestrel Buds Pro',
    category: 'Audio',
    subtitle: 'Planar-Hybrid In-Ear · IP55 Weather Sealed · Wireless Case',
    description:
      'Pocket-sized acoustic clarity with dual planar-dynamic drivers, seamless device handoff between your phone and tablet, and an anodized charging case.',
    basePrice: 219,
    availability: 'In Stock',
    vectorRender: 'studio_buds',
    finishes: [
      { id: 'alloy', name: 'Brushed Alloy', hex: '#B4B8BF' },
      { id: 'obsidian', name: 'Matte Black', hex: '#1F2024' },
    ],
    storageOptions: [
      { id: 'standard', label: 'USB-C + Qi2 Case', priceDelta: 0 },
    ],
    specs: {
      display: '11mm Dynamic + Micro-Planar Tweeter',
      silicon: 'Ultra-Low Latency Audio DSP',
      cameraOrAudio: '6-Mic Beamforming + Adaptive ANC',
      battery: '8 hrs Buds + 32 hrs Case',
      connectivity: 'Bluetooth 5.4, Multipoint, Qi2',
      weight: '5.1 g per bud',
    },
    inBox: ['Kestrel Buds Pro', 'Anodized Charge Case', '4× Silicone Ear Tips'],
  },
  {
    id: 'kestrel-gan-station',
    slug: 'kestrel-gan-140w-dock',
    name: 'Kestrel 140W GaN Station',
    category: 'Accessories',
    subtitle: '4-Port PD 3.1 Hub · Machined Aluminum · Real-Time Wattage',
    description:
      'Power a workstation laptop, pro tablet, and smartphone simultaneously from one solid machined desktop brick with zero thermal throttling.',
    basePrice: 129,
    availability: 'In Stock',
    vectorRender: 'gan_dock',
    finishes: [
      { id: 'silver', name: 'Anodized Silver', hex: '#C8CCD2' },
      { id: 'slate', name: 'Dark Slate', hex: '#2E3036' },
    ],
    storageOptions: [
      { id: 'us-eu-uk', label: 'Global Plug Kit', priceDelta: 0 },
      { id: 'with-240w', label: 'Includes 2× 240W Cables', priceDelta: 35 },
    ],
    specs: {
      display: '4-Port Output (3× USB-C PD 3.1 + 1× USB-A)',
      silicon: 'GaN III Smart Load Balancing IC',
      cameraOrAudio: '140W Max Single-Port Output',
      battery: 'Active Thermal Guard (1,000 checks/sec)',
      connectivity: 'Universal 100–240V AC Input',
      weight: '295 g',
    },
    inBox: ['Kestrel 140W GaN Station', '1.5m AC Desk Cord', 'Travel Plug Adapters'],
  },
];

export const TESTIMONIALS = [
  {
    name: 'Marcus Lindqvist',
    role: 'Principal Industrial Designer',
    organization: 'Nordform Studio',
    quote:
      'Switched our studio CAD review fleet from bulky workstations to Kestrel Slate Pro 13 tablets. Color accuracy across D65 workflows held within 0.8 Delta-E over nine months.',
  },
  {
    name: 'Priya Subramanian',
    role: 'Staff Mobile Architect',
    organization: 'Beacon Systems',
    quote:
      'Kestrel One Pro and Fold X run clean, unlocked firmware out of the box—our QA team cut device provisioning time by 45% across 30 test units.',
  },
  {
    name: 'David Kowalski',
    role: 'Mastering Engineer',
    organization: 'Soundhaus Berlin',
    quote:
      'Having 24-bit/96kHz lossless USB-C playback built directly into Reference ANC means I can verify final mixes on flights without carrying a separate portable DAC.',
  },
];
