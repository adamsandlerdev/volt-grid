export interface VariantAxis {
  type: 'edition' | 'size' | 'one';
  values: string[];
}

export interface ProductSeed {
  name: string;
  brand: string;
  description: string;
  attributes: Record<string, unknown>;
  basePrice: number;
  compareAtPrice?: number;
  imageUrls: string[];
  axis: VariantAxis;
}

export interface SubcategorySeed {
  name: string;
  products: ProductSeed[];
}

export interface CategorySeed {
  name: string;
  description: string;
  children: SubcategorySeed[];
}

const storage = (...values: string[]): VariantAxis => ({ type: 'size', values });
const editions = (...values: string[]): VariantAxis => ({ type: 'edition', values });
const storageSizes: VariantAxis = storage('128GB', '256GB', '512GB', '1TB');
const oneSize: VariantAxis = { type: 'one', values: ['Standard'] };

/** Curated Unsplash electronics photography — devices, setups, and product stills. */
const img = {
  laptop: 'https://images.unsplash.com/photo-1496181133206-282ece443082?auto=format&fit=crop&w=900&h=900&q=80',
  laptopOpen: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&h=900&q=80',
  phone: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&h=900&q=80',
  phoneFlat: 'https://images.unsplash.com/photo-1598327105666-5b1734f4d9f0?auto=format&fit=crop&w=900&h=900&q=80',
  headphones: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&h=900&q=80',
  headphonesAlt: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&h=900&q=80',
  watch: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&h=900&q=80',
  keyboard: 'https://images.unsplash.com/photo-1587829741301-dc798b83f5bd?auto=format&fit=crop&w=900&h=900&q=80',
  monitor: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&h=900&q=80',
  tablet: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&h=900&q=80',
  speaker: 'https://images.unsplash.com/photo-1608043159229-423783a70458?auto=format&fit=crop&w=900&h=900&q=80',
  camera: 'https://images.unsplash.com/photo-1516035069378-29a1b244cc32?auto=format&fit=crop&w=900&h=900&q=80',
  gaming: 'https://images.unsplash.com/photo-1538481190695-1922b6c0a0a5?auto=format&fit=crop&w=900&h=900&q=80',
  deskSetup: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&h=900&q=80',
  smartHome: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&h=900&q=80',
  earbuds: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&h=900&q=80',
  drone: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=900&h=900&q=80',
  ssd: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&h=900&q=80',
  router: 'https://images.unsplash.com/photo-1606904822847-186544358f08?auto=format&fit=crop&w=900&h=900&q=80',
  hero: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1800&h=1100&q=80',
};

export const HERO_IMAGE = img.hero;

export const CATALOG: CategorySeed[] = [
  {
    name: 'New Arrivals',
    description: 'Latest flagship devices and just-released hardware.',
    children: [
      {
        name: 'Smartphones',
        products: [
          {
            name: 'Nova X Pro 5G',
            brand: 'VoltGrid',
            description:
              'Flagship smartphone with a 6.7" AMOLED display, triple-camera array, and all-day battery. Ceramic frame, IP68 rated, and ready for 5G networks worldwide.',
            attributes: {
              processor: 'Octa-core 3.2 GHz',
              storage: '256GB base',
              connectivity: '5G · Wi-Fi 6E · Bluetooth 5.3',
              warranty: '2-year limited',
            },
            basePrice: 89900,
            compareAtPrice: 99900,
            imageUrls: [img.phone, img.phoneFlat, img.deskSetup],
            axis: storageSizes,
          },
          {
            name: 'Pulse Mini 5G',
            brand: 'Apex Mobile',
            description:
              'Compact powerhouse with a 6.1" display, excellent single-hand ergonomics, and a camera system tuned for low-light photography.',
            attributes: {
              processor: 'Octa-core 2.8 GHz',
              storage: '128GB base',
              connectivity: '5G · Wi-Fi 6 · NFC',
              warranty: '1-year limited',
            },
            basePrice: 64900,
            imageUrls: [img.phoneFlat, img.phone, img.smartHome],
            axis: storage('128GB', '256GB', '512GB'),
          },
          {
            name: 'Edge Fold Lite',
            brand: 'Horizon Devices',
            description:
              'Foldable phone with a crease-resistant inner panel and a cover display for quick notifications. Multitask across two apps side by side.',
            attributes: {
              processor: 'Snapdragon-class 8-core',
              storage: '512GB',
              connectivity: '5G · Wi-Fi 6E',
              warranty: '2-year limited',
            },
            basePrice: 129900,
            compareAtPrice: 139900,
            imageUrls: [img.phone, img.tablet, img.phoneFlat],
            axis: editions('Graphite', 'Silver Frost'),
          },
        ],
      },
      {
        name: 'Laptops & Tablets',
        products: [
          {
            name: 'GridBook Air 14',
            brand: 'VoltGrid',
            description:
              'Ultralight 14" laptop with an M-class efficiency chip, 18-hour battery, and a fanless design. Ideal for developers, writers, and mobile professionals.',
            attributes: {
              processor: '10-core efficiency chip',
              storage: '512GB SSD',
              connectivity: 'Wi-Fi 6E · Thunderbolt 4 · Bluetooth 5.3',
              warranty: '2-year limited',
            },
            basePrice: 119900,
            imageUrls: [img.laptop, img.laptopOpen, img.deskSetup],
            axis: storage('256GB', '512GB', '1TB'),
          },
          {
            name: 'Canvas Tab Pro 12.9',
            brand: 'PixelForge',
            description:
              '12.9" tablet with stylus support, 120Hz ProMotion display, and desktop-class creative apps. Attach a keyboard for a full workstation on the go.',
            attributes: {
              processor: '12-core tablet SoC',
              storage: '256GB',
              connectivity: 'Wi-Fi 6E · USB-C',
              warranty: '1-year limited',
            },
            basePrice: 79900,
            imageUrls: [img.tablet, img.laptopOpen, img.keyboard],
            axis: storage('128GB', '256GB', '512GB'),
          },
        ],
      },
    ],
  },
  {
    name: 'Audio & Wearables',
    description: 'Headphones, earbuds, and smart wearables for every lifestyle.',
    children: [
      {
        name: 'Headphones & Earbuds',
        products: [
          {
            name: 'WaveCancel Studio Pro',
            brand: 'SoundArc',
            description:
              'Over-ear headphones with adaptive noise cancellation, 40-hour battery, and studio-tuned drivers. Fold flat for travel with a hard-shell case included.',
            attributes: {
              processor: 'Custom ANC DSP',
              storage: 'N/A',
              connectivity: 'Bluetooth 5.3 · 3.5mm · USB-C',
              warranty: '2-year limited',
            },
            basePrice: 34900,
            compareAtPrice: 39900,
            imageUrls: [img.headphones, img.headphonesAlt, img.deskSetup],
            axis: editions('Midnight', 'Sandstone'),
          },
          {
            name: 'PulseBuds Air',
            brand: 'VoltGrid',
            description:
              'True wireless earbuds with transparency mode, wireless charging case, and IPX5 sweat resistance. Six microphones for crystal-clear calls.',
            attributes: {
              processor: 'Low-latency audio chip',
              storage: 'N/A',
              connectivity: 'Bluetooth 5.3 · multipoint',
              warranty: '1-year limited',
            },
            basePrice: 17900,
            imageUrls: [img.earbuds, img.headphones, img.phone],
            axis: oneSize,
          },
          {
            name: 'OpenEar Sport One',
            brand: 'Kinetic Audio',
            description:
              'Bone-conduction open-ear headphones designed for runners and cyclists. Hear your surroundings while enjoying punchy bass on the move.',
            attributes: {
              processor: 'Sport-tuned DSP',
              storage: 'N/A',
              connectivity: 'Bluetooth 5.2 · IP67',
              warranty: '1-year limited',
            },
            basePrice: 12900,
            imageUrls: [img.headphonesAlt, img.earbuds, img.watch],
            axis: oneSize,
          },
        ],
      },
      {
        name: 'Smartwatches',
        products: [
          {
            name: 'VitalTrack Ultra',
            brand: 'PulseWear',
            description:
              'Premium smartwatch with ECG, blood oxygen monitoring, GPS, and 7-day battery. Titanium case with sapphire crystal glass.',
            attributes: {
              processor: 'Dual-core wearable SoC',
              storage: '32GB',
              connectivity: 'Bluetooth 5.3 · Wi-Fi · LTE optional',
              warranty: '2-year limited',
            },
            basePrice: 44900,
            imageUrls: [img.watch, img.phone, img.headphones],
            axis: editions('Titanium', 'Graphite', 'Rose Gold'),
          },
        ],
      },
    ],
  },
  {
    name: 'Computing & Smart Home',
    description: 'Monitors, peripherals, networking, and connected home devices.',
    children: [
      {
        name: 'Displays & Peripherals',
        products: [
          {
            name: 'Clarity 32" 4K Monitor',
            brand: 'ViewPoint',
            description:
              '32" 4K IPS panel with 99% sRGB coverage, USB-C power delivery, and a fully adjustable stand. Perfect for photo editing and multi-window workflows.',
            attributes: {
              processor: 'N/A',
              storage: 'N/A',
              connectivity: 'USB-C · HDMI 2.1 · DisplayPort',
              warranty: '3-year panel warranty',
            },
            basePrice: 54900,
            imageUrls: [img.monitor, img.deskSetup, img.laptop],
            axis: oneSize,
          },
          {
            name: 'MechType TKL Keyboard',
            brand: 'KeyForge',
            description:
              'Tenkeyless mechanical keyboard with hot-swappable switches, per-key RGB, and a machined aluminum frame. Includes a braided USB-C cable.',
            attributes: {
              processor: 'N/A',
              storage: 'N/A',
              connectivity: 'USB-C · Bluetooth 5.0 (dual mode)',
              warranty: '2-year limited',
            },
            basePrice: 15900,
            imageUrls: [img.keyboard, img.gaming, img.monitor],
            axis: editions('Linear Red', 'Tactile Brown', 'Clicky Blue'),
          },
        ],
      },
      {
        name: 'Smart Home & Networking',
        products: [
          {
            name: 'EchoSphere Smart Speaker',
            brand: 'HomePulse',
            description:
              'Voice-controlled smart speaker with room-filling 360° audio, multi-room pairing, and built-in smart home hub for lights, locks, and thermostats.',
            attributes: {
              processor: 'Voice AI chip',
              storage: 'N/A',
              connectivity: 'Wi-Fi 6 · Bluetooth 5.0 · Matter',
              warranty: '1-year limited',
            },
            basePrice: 9900,
            compareAtPrice: 12900,
            imageUrls: [img.speaker, img.smartHome, img.deskSetup],
            axis: editions('Charcoal', 'Pearl White'),
          },
          {
            name: 'MeshLink Wi-Fi 6E Router',
            brand: 'NetStream',
            description:
              'Tri-band Wi-Fi 6E mesh router covering up to 2,500 sq ft. OFDMA, MU-MIMO, and a dedicated backhaul band for whole-home gigabit speeds.',
            attributes: {
              processor: 'Quad-core 2.0 GHz',
              storage: 'N/A',
              connectivity: 'Wi-Fi 6E · 2.5G WAN · 4× Gigabit LAN',
              warranty: '3-year limited',
            },
            basePrice: 24900,
            imageUrls: [img.router, img.smartHome, img.ssd],
            axis: oneSize,
          },
          {
            name: 'SkyCapture Mini Drone',
            brand: 'AeroVision',
            description:
              'Foldable 4K camera drone with 34-minute flight time, obstacle avoidance, and automated flight modes. Includes a compact controller and carrying case.',
            attributes: {
              processor: 'Flight control SoC',
              storage: '64GB internal',
              connectivity: 'OcuSync · Wi-Fi · GPS',
              warranty: '1-year limited',
            },
            basePrice: 59900,
            compareAtPrice: 69900,
            imageUrls: [img.drone, img.camera, img.smartHome],
            axis: oneSize,
          },
        ],
      },
    ],
  },
];

export type CustomerKind = 'credential' | 'google' | 'invited';

export interface CustomerSeed {
  firstName: string;
  lastName: string;
  kind: CustomerKind;
  city: string;
  region: string;
  country: string;
}

export const CUSTOMERS: CustomerSeed[] = [
  { firstName: 'Olivia', lastName: 'Bennett', kind: 'credential', city: 'Brooklyn', region: 'NY', country: 'US' },
  { firstName: 'Liam', lastName: 'Carter', kind: 'credential', city: 'Austin', region: 'TX', country: 'US' },
  { firstName: 'Sophia', lastName: 'Nguyen', kind: 'google', city: 'San Jose', region: 'CA', country: 'US' },
  { firstName: 'Noah', lastName: 'Patel', kind: 'credential', city: 'Chicago', region: 'IL', country: 'US' },
  { firstName: 'Emma', lastName: 'Rodriguez', kind: 'credential', city: 'Denver', region: 'CO', country: 'US' },
  { firstName: 'James', lastName: 'O’Connor', kind: 'google', city: 'Boston', region: 'MA', country: 'US' },
  { firstName: 'Ava', lastName: 'Thompson', kind: 'credential', city: 'Seattle', region: 'WA', country: 'US' },
  { firstName: 'William', lastName: 'Hughes', kind: 'credential', city: 'Portland', region: 'OR', country: 'US' },
  { firstName: 'Isabella', lastName: 'Rossi', kind: 'invited', city: 'Miami', region: 'FL', country: 'US' },
  { firstName: 'Ethan', lastName: 'Walsh', kind: 'invited', city: 'Nashville', region: 'TN', country: 'US' },
];

export const STREETS = [
  '120 Tech Park Blvd',
  '48 Innovation Way',
  '900 Circuit Drive',
  '17 Silicon Court',
  '231 Digital Harbor',
  '64 Gateway Place',
  '512 Cloud Lane',
  '8 Data Center Rd',
];

export const REVIEW_TITLES = [
  'Excellent build quality',
  'Fast shipping, well packed',
  'Specs matched the listing',
  'My daily driver now',
  'Battery life exceeded expectations',
  'Setup was straightforward',
];

export const REVIEW_BODIES = [
  'Arrived in original packaging with all accessories. Device powered on immediately with no issues.',
  'Ordered on Monday, delivered Wednesday. Tracking updates were accurate throughout.',
  'Every spec on the product page matched what I received. No surprises.',
  'Already replaced my old device — performance is noticeably better across the board.',
  'Battery easily lasts a full workday with moderate use. Very impressed.',
  'Unboxed, signed in, and was up and running in under ten minutes. Smooth experience.',
];
