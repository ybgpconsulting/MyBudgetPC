import { PhoneItem } from '../types';

const DEMO_IMAGES = {
  laptop: new URL('../assets/demo-products/laptop.svg', import.meta.url).href,
  desktop: new URL('../assets/demo-products/desktop.svg', import.meta.url).href,
  build: new URL('../assets/demo-products/build.svg', import.meta.url).href,
  component: new URL('../assets/demo-products/component.svg', import.meta.url).href,
  monitor: new URL('../assets/demo-products/monitor.svg', import.meta.url).href,
  accessories: new URL('../assets/demo-products/accessories.svg', import.meta.url).href,
};

export const DEMO_PRODUCT_CATEGORIES = [
  'Laptops',
  'Desktop Computers',
  'Custom PC Builds',
  'Components',
  'Monitors',
  'Accessories',
] as const;

type DemoProductCategory = typeof DEMO_PRODUCT_CATEGORIES[number];

interface DemoListing {
  category: DemoProductCategory;
  brand: string;
  model: string;
  storage: string;
  colour: string;
  price: number;
  screenSize?: string;
  ram?: string;
  processor?: string;
  highlights: readonly string[];
}

const LAPTOP_MODELS = [
  ['ThinkPad T480', 22900],
  ['ThinkPad T490', 25900],
  ['ThinkPad T14 Gen 1 (Intel)', 32900],
  ['ThinkPad T14 Gen 2 (Intel)', 38900],
  ['ThinkPad T14 Gen 3 (Intel)', 47900],
  ['ThinkPad L480', 18900],
  ['ThinkPad L490', 21900],
  ['ThinkPad E480', 17900],
  ['ThinkPad E490', 20900],
  ['ThinkPad X1 Carbon Gen 6', 29900],
  ['ThinkPad X1 Carbon Gen 7', 35900],
  ['ThinkPad X1 Carbon Gen 8', 42900],
] as const;

const DESKTOP_MODELS = [
  ['ThinkCentre M720q Tiny', 19900],
  ['ThinkCentre M920q Tiny', 24900],
  ['ThinkCentre M920x Tiny', 28900],
  ['ThinkCentre M75q Gen 1 Tiny', 21900],
  ['ThinkCentre M75q Gen 2 Tiny', 27900],
  ['ThinkCentre M75q Gen 3 Tiny', 32900],
  ['ThinkCentre M70q Gen 2 Tiny', 26900],
  ['ThinkCentre M70q Gen 3 Tiny', 31900],
  ['ThinkCentre M90q Gen 2 Tiny', 33900],
  ['ThinkCentre M90q Gen 3 Tiny', 38900],
  ['ThinkCentre M720s Small Form Factor', 22900],
  ['ThinkCentre M920s Small Form Factor', 27900],
] as const;

const CUSTOM_BUILD_MODELS = [
  ['AMD Ryzen 5 5600', 'NVIDIA GeForce RTX 4060 8GB', 'DDR4', 62900],
  ['AMD Ryzen 5 7600', 'NVIDIA GeForce RTX 4060 8GB', 'DDR5', 75900],
  ['AMD Ryzen 7 5700X', 'NVIDIA GeForce RTX 4060 Ti 8GB', 'DDR4', 78900],
  ['AMD Ryzen 7 7800X3D', 'NVIDIA GeForce RTX 4070 12GB', 'DDR5', 119900],
  ['Intel Core i5-12400F', 'NVIDIA GeForce RTX 4060 8GB', 'DDR4', 69900],
  ['Intel Core i5-13400F', 'NVIDIA GeForce RTX 4060 8GB', 'DDR4', 77900],
  ['Intel Core i5-13600K', 'AMD Radeon RX 7800 XT 16GB', 'DDR5', 109900],
  ['Intel Core i7-13700K', 'NVIDIA GeForce RTX 4070 12GB', 'DDR5', 129900],
  ['AMD Ryzen 5 7600', 'AMD Radeon RX 7600 8GB', 'DDR5', 74900],
  ['AMD Ryzen 5 5600', 'AMD Radeon RX 6600 8GB', 'DDR4', 55900],
  ['AMD Ryzen 7 7700', 'AMD Radeon RX 7700 XT 12GB', 'DDR5', 109900],
  ['AMD Ryzen 7 7800X3D', 'AMD Radeon RX 7800 XT 16GB', 'DDR5', 124900],
] as const;

const COMPONENTS: DemoListing[] = [
  {
    category: 'Components',
    brand: 'AMD',
    model: 'Ryzen 5 5600',
    storage: 'Desktop CPU',
    colour: 'Varies by SKU',
    price: 10900,
    processor: 'Socket AM4',
    highlights: ['6 cores / 12 threads', 'Socket AM4 desktop processor', '65W default TDP'],
  },
  {
    category: 'Components',
    brand: 'AMD',
    model: 'Ryzen 5 7600',
    storage: 'Desktop CPU',
    colour: 'Varies by SKU',
    price: 18900,
    processor: 'Socket AM5',
    highlights: ['6 cores / 12 threads', 'Socket AM5 desktop processor', 'Integrated Radeon graphics'],
  },
  {
    category: 'Components',
    brand: 'Intel',
    model: 'Core i5-12400F',
    storage: 'Desktop CPU',
    colour: 'Varies by SKU',
    price: 13900,
    processor: 'Socket LGA1700',
    highlights: ['6 cores / 12 threads', '12th Gen Intel Core desktop processor', 'Discrete graphics required'],
  },
  {
    category: 'Components',
    brand: 'NVIDIA',
    model: 'GeForce RTX 4060 8GB',
    storage: '8GB GDDR6 graphics memory',
    colour: 'Varies by board partner',
    price: 32900,
    processor: 'PCI Express graphics card',
    highlights: ['8GB GDDR6 memory', 'NVIDIA Ada Lovelace architecture', 'Board dimensions and outputs vary by manufacturer'],
  },
  {
    category: 'Components',
    brand: 'Samsung',
    model: '990 PRO NVMe SSD 1TB',
    storage: '1TB M.2 NVMe SSD',
    colour: 'Black',
    price: 10900,
    processor: 'PCIe 4.0 x4',
    highlights: ['1TB capacity', 'M.2 2280 form factor', 'PCIe 4.0 NVMe interface'],
  },
  {
    category: 'Components',
    brand: 'Western Digital',
    model: 'WD_BLACK SN850X NVMe SSD 1TB',
    storage: '1TB M.2 NVMe SSD',
    colour: 'Black',
    price: 9900,
    processor: 'PCIe 4.0 x4',
    highlights: ['1TB capacity', 'M.2 2280 form factor', 'PCIe 4.0 NVMe interface'],
  },
  {
    category: 'Components',
    brand: 'Crucial',
    model: 'P3 Plus NVMe SSD 1TB',
    storage: '1TB M.2 NVMe SSD',
    colour: 'Black',
    price: 6900,
    processor: 'PCIe 4.0 x4',
    highlights: ['1TB capacity', 'M.2 2280 form factor', 'PCIe 4.0 NVMe interface'],
  },
  {
    category: 'Components',
    brand: 'Corsair',
    model: 'Vengeance LPX 16GB (2 x 8GB) DDR4-3200',
    storage: '16GB memory kit',
    colour: 'Varies by SKU',
    price: 3900,
    ram: 'DDR4-3200',
    processor: 'Desktop UDIMM',
    highlights: ['16GB matched kit (2 x 8GB)', 'DDR4-3200 rated speed', 'Check motherboard compatibility'],
  },
  {
    category: 'Components',
    brand: 'Corsair',
    model: 'Vengeance 32GB (2 x 16GB) DDR5-6000',
    storage: '32GB memory kit',
    colour: 'Varies by SKU',
    price: 7900,
    ram: 'DDR5-6000',
    processor: 'Desktop UDIMM',
    highlights: ['32GB matched kit (2 x 16GB)', 'DDR5-6000 rated speed', 'Check motherboard compatibility'],
  },
  {
    category: 'Components',
    brand: 'ASUS',
    model: 'TUF Gaming B550-PLUS',
    storage: 'ATX motherboard',
    colour: 'Black',
    price: 11900,
    processor: 'AMD AM4 / B550 chipset',
    highlights: ['ATX motherboard', 'AMD B550 chipset and AM4 socket', 'Memory and CPU support depend on exact revision and BIOS'],
  },
  {
    category: 'Components',
    brand: 'MSI',
    model: 'PRO B650M-P',
    storage: 'Micro-ATX motherboard',
    colour: 'Black',
    price: 11900,
    processor: 'AMD AM5 / B650 chipset',
    highlights: ['Micro-ATX motherboard', 'AMD B650 chipset and AM5 socket', 'Memory and CPU support depend on exact revision and BIOS'],
  },
  {
    category: 'Components',
    brand: 'Corsair',
    model: 'RM650e 650W',
    storage: '650W power supply',
    colour: 'Black',
    price: 7900,
    processor: 'ATX power supply',
    highlights: ['650W rated output', 'Fully modular cable design', 'Confirm connector and case compatibility'],
  },
];

const MONITOR_MODELS: ReadonlyArray<readonly [string, string, string, string, string, number]> = [
  ['Dell', 'P2422H', '23.8-inch', '1920 x 1080', 'IPS, 60Hz', 7900],
  ['Dell', 'P2722H', '27-inch', '1920 x 1080', 'IPS, 60Hz', 10900],
  ['Dell', 'S2721D', '27-inch', '2560 x 1440', 'IPS, 75Hz', 14900],
  ['Dell', 'U2723QE', '27-inch', '3840 x 2160', 'IPS Black, 60Hz', 39900],
  ['LG', '27UP850-W', '27-inch', '3840 x 2160', 'IPS, 60Hz', 29900],
  ['LG', '27GL83A-B', '27-inch', '2560 x 1440', 'IPS, 144Hz', 21900],
  ['Samsung', 'Odyssey G5 27-inch (LC27G55T)', '27-inch', '2560 x 1440', 'Curved VA, 144Hz', 16900],
  ['Samsung', 'S24R350FHN', '23.8-inch', '1920 x 1080', 'IPS, 75Hz', 6900],
  ['ASUS', 'TUF Gaming VG249Q1A', '23.8-inch', '1920 x 1080', 'IPS, 165Hz', 12900],
  ['AOC', '24G2SP', '23.8-inch', '1920 x 1080', 'IPS, up to 165Hz', 12900],
  ['Gigabyte', 'M27Q', '27-inch', '2560 x 1440', 'IPS, up to 170Hz (revision dependent)', 24900],
  ['BenQ', 'GW2480', '23.8-inch', '1920 x 1080', 'IPS, 60Hz', 6900],
];

const MONITORS: DemoListing[] = MONITOR_MODELS.map(([brand, model, screenSize, resolution, panelAndRefresh, price]) => ({
  category: 'Monitors',
  brand,
  model,
  storage: resolution,
  colour: 'Varies by SKU',
  price,
  screenSize,
  processor: panelAndRefresh,
  highlights: [screenSize, resolution, panelAndRefresh, 'Exact ports, stand and regional SKU may vary'],
}));

const ACCESSORIES: DemoListing[] = [
  {
    category: 'Accessories',
    brand: 'Logitech',
    model: 'MX Master 3S',
    storage: 'Wireless mouse',
    colour: 'Varies by SKU',
    price: 7900,
    processor: 'Bluetooth / Logi Bolt',
    highlights: ['Up to 8,000 DPI sensor', 'MagSpeed electromagnetic scroll wheel', 'Logi Bolt receiver availability depends on package'],
  },
  {
    category: 'Accessories',
    brand: 'Logitech',
    model: 'MK270 Wireless Combo',
    storage: 'Keyboard and mouse combo',
    colour: 'Black',
    price: 1890,
    processor: '2.4GHz wireless USB receiver',
    highlights: ['Wireless keyboard and mouse set', '2.4GHz USB receiver connection', 'Layout and receiver are package-specific'],
  },
  {
    category: 'Accessories',
    brand: 'Logitech',
    model: 'K380 Multi-Device Bluetooth Keyboard',
    storage: 'Bluetooth keyboard',
    colour: 'Varies by SKU',
    price: 2990,
    processor: 'Bluetooth',
    highlights: ['Compact wireless keyboard', 'Connects with up to three devices', 'Device and OS compatibility should be checked'],
  },
  {
    category: 'Accessories',
    brand: 'Logitech',
    model: 'C920s HD Pro Webcam',
    storage: 'USB webcam',
    colour: 'Black',
    price: 4990,
    processor: 'USB-A',
    highlights: ['Full HD 1080p video', 'Privacy shutter included with this model', 'Mount and package contents are illustrative'],
  },
  {
    category: 'Accessories',
    brand: 'Logitech',
    model: 'G502 HERO High Performance Gaming Mouse',
    storage: 'Wired gaming mouse',
    colour: 'Black',
    price: 3990,
    processor: 'USB-A',
    highlights: ['HERO sensor up to 25,600 DPI', 'Adjustable weight system', 'Programmable controls'],
  },
  {
    category: 'Accessories',
    brand: 'Logitech',
    model: 'G413 SE Mechanical Gaming Keyboard',
    storage: 'Wired keyboard',
    colour: 'Black',
    price: 4990,
    processor: 'USB',
    highlights: ['Mechanical gaming keyboard', 'White backlighting', 'Layout and key condition are illustrative'],
  },
  {
    category: 'Accessories',
    brand: 'Logitech',
    model: 'Zone Vibe 100 Wireless Headset',
    storage: 'Wireless headset',
    colour: 'Varies by SKU',
    price: 7990,
    processor: 'Bluetooth',
    highlights: ['Wireless over-ear headset', '40mm speaker drivers', 'Microphone and battery condition are not represented'],
  },
  {
    category: 'Accessories',
    brand: 'Razer',
    model: 'DeathAdder V3 Wired',
    storage: 'Wired gaming mouse',
    colour: 'Black',
    price: 6990,
    processor: 'USB',
    highlights: ['Wired ergonomic gaming mouse', 'Focus Pro optical sensor family', 'Exact model revision determines sensor and controls'],
  },
  {
    category: 'Accessories',
    brand: 'Razer',
    model: 'BlackWidow V4 X',
    storage: 'Wired mechanical keyboard',
    colour: 'Black',
    price: 9990,
    processor: 'USB',
    highlights: ['Mechanical gaming keyboard', 'Six dedicated macro keys', 'Switch and regional layout vary by SKU'],
  },
  {
    category: 'Accessories',
    brand: 'HyperX',
    model: 'Cloud Stinger 2 Gaming Headset',
    storage: 'Wired headset',
    colour: 'Black',
    price: 2990,
    processor: '3.5mm audio',
    highlights: ['Over-ear gaming headset', 'Wired audio connection', 'Package and platform support vary by SKU'],
  },
  {
    category: 'Accessories',
    brand: 'Anker',
    model: '555 USB-C Hub (8-in-1)',
    storage: 'USB-C hub',
    colour: 'Grey',
    price: 4990,
    processor: 'USB-C host connection',
    highlights: ['Eight-port USB-C hub', 'HDMI, USB-A, Ethernet and card-reader connections', 'Power and display support depend on host device'],
  },
  {
    category: 'Accessories',
    brand: 'Samsung',
    model: 'T7 Portable SSD 1TB',
    storage: '1TB portable SSD',
    colour: 'Varies by SKU',
    price: 9900,
    processor: 'USB 3.2 Gen 2',
    highlights: ['1TB portable solid-state drive', 'USB 3.2 Gen 2 interface', 'Cable and enclosure condition are illustrative'],
  },
];

const IMAGE_BY_CATEGORY: Record<DemoProductCategory, string> = {
  Laptops: DEMO_IMAGES.laptop,
  'Desktop Computers': DEMO_IMAGES.desktop,
  'Custom PC Builds': DEMO_IMAGES.build,
  Components: DEMO_IMAGES.component,
  Monitors: DEMO_IMAGES.monitor,
  Accessories: DEMO_IMAGES.accessories,
};

const PREFIX_BY_CATEGORY: Record<DemoProductCategory, string> = {
  Laptops: 'LAP',
  'Desktop Computers': 'DES',
  'Custom PC Builds': 'BLD',
  Components: 'CMP',
  Monitors: 'MON',
  Accessories: 'ACC',
};

const laptopListings: DemoListing[] = LAPTOP_MODELS.map(([model, price]) => ({
  category: 'Laptops',
  brand: 'Lenovo',
  model,
  storage: 'Configuration varies by SKU',
  colour: 'Varies by SKU',
  price,
  screenSize: '14-inch model family',
  ram: 'Memory varies by SKU',
  processor: 'Processor varies by SKU',
  highlights: [
    '14-inch Lenovo ThinkPad laptop model',
    'Display options vary by exact configuration',
    'Processor, memory and storage vary by SKU',
    'Condition, price and quantity are illustrative',
  ],
}));

const desktopListings: DemoListing[] = DESKTOP_MODELS.map(([model, price]) => ({
  category: 'Desktop Computers',
  brand: 'Lenovo',
  model,
  storage: 'Configuration varies by SKU',
  colour: 'Varies by SKU',
  price,
  screenSize: 'Display sold separately',
  ram: 'Memory varies by SKU',
  processor: 'Processor varies by SKU',
  highlights: [
    'Lenovo ThinkCentre desktop model',
    model.includes('Tiny') ? 'Tiny form factor' : 'Small form factor',
    'Processor, memory, storage and ports vary by SKU',
    'Display sold separately',
  ],
}));

const buildListings: DemoListing[] = CUSTOM_BUILD_MODELS.map(([processor, graphics, memory, price]) => ({
  category: 'Custom PC Builds',
  brand: 'Sample configuration',
  model: `${processor} + ${graphics} Sample Build`,
  storage: 'Component selection is illustrative',
  colour: 'Illustrative',
  price,
  screenSize: 'Display sold separately',
  ram: `Example ${memory} memory`,
  processor,
  highlights: [
    processor,
    graphics,
    `Example ${memory} memory configuration`,
    'Sample combination only; no assembled stock is represented',
  ],
}));

const DEMO_LISTINGS: DemoListing[] = [
  ...laptopListings,
  ...desktopListings,
  ...buildListings,
  ...COMPONENTS,
  ...MONITORS,
  ...ACCESSORIES,
];

const categorySequences = new Map<DemoProductCategory, number>();

function demoProduct(listing: DemoListing): PhoneItem {
  const sequence = (categorySequences.get(listing.category) || 0) + 1;
  categorySequences.set(listing.category, sequence);
  const prefix = PREFIX_BY_CATEGORY[listing.category];

  return {
    id: `demo-${prefix.toLowerCase()}-${String(sequence).padStart(3, '0')}`,
    category: listing.category,
    brand: listing.brand,
    model: listing.model,
    storage: listing.storage,
    colour: listing.colour,
    condition: (['A', 'B', 'C'] as const)[(sequence - 1) % 3],
    conditionDescription: 'Demo listing only. Manufacturer models and listed product-family specifications are genuine; configuration, condition, price and sample quantity are illustrative and do not describe available stock.',
    price: listing.price,
    originalMsp: 0,
    billAvailable: false,
    billAmount: 0,
    priceDrop: false,
    featured: sequence <= 2,
    status: 'Available',
    availableQuantity: (sequence % 3) + 1,
    dateAdded: '2026-09-10',
    images: [IMAGE_BY_CATEGORY[listing.category]],
    inBox: {
      chargerIncluded: false,
      originalBox: false,
      taxInvoiceProvided: false,
      cableIncluded: false,
      originalBillIncluded: false,
      warrantyApplicable: false,
    },
    keyFeatures: [...listing.highlights],
    inspectionPassed: [],
    stockTag: `DEMO-${prefix}-${String(sequence).padStart(3, '0')}`,
    screenSize: listing.screenSize,
    ram: listing.ram,
    processor: listing.processor,
  };
}

export const DEMO_PRODUCTS: PhoneItem[] = DEMO_LISTINGS.map(demoProduct);
