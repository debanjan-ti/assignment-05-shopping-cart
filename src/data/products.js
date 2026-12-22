function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createProductVisual({ bg, accent, tag, symbol }) {
  const safeBg = escapeXml(bg);
  const safeAccent = escapeXml(accent);
  const safeTag = escapeXml(tag);
  const safeSymbol = escapeXml(symbol);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 180" width="280" height="180">
      <rect width="280" height="180" fill="${safeBg}" />
      <circle cx="236" cy="34" r="56" fill="${safeAccent}" fill-opacity="0.1" />
      <circle cx="44" cy="156" r="46" fill="${safeAccent}" fill-opacity="0.08" />
      <rect x="92" y="30" width="96" height="96" rx="22" fill="#ffffff" stroke="${safeAccent}" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="140" y="78" text-anchor="middle" dominant-baseline="central" font-size="42" font-family="Segoe UI Emoji, Apple Color Emoji, Noto Color Emoji, sans-serif">${safeSymbol}</text>
      <text x="140" y="156" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" letter-spacing="1.4" fill="${safeAccent}">${safeTag}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const CATEGORIES = [
  'All',
  'Fresh & Dairy',
  'Staples & Snacks',
  'Personal Care',
  'Beverages',
  'Appliances',
];

export const COUPONS = [
  {
    code: 'FRESH10',
    percent: 10,
    minOrder: 0,
    description: '10% off on all supermarket orders',
  },
  {
    code: 'SUPER15',
    percent: 15,
    minOrder: 1500,
    description: '15% off on orders of ₹1,500 or more',
  },
  {
    code: 'HOME20',
    percent: 20,
    minOrder: 10000,
    description: '20% off on appliances & orders above ₹10,000',
  },
  {
    code: 'STUDENT5',
    percent: 5,
    minOrder: 0,
    description: '5% extra student savings',
  },
];

// GST rates follow India's GST 2.0 slab structure:
// 0% fresh essentials & UHT milk/paneer, 5% packaged foods & daily personal care,
// 18% electronics & home appliances, 40% aerated/sugary beverages.
export const PRODUCTS = [
  {
    id: 'p-1',
    name: 'Farm Fresh Tomatoes',
    unit: '1 kg',
    category: 'Fresh & Dairy',
    price: 48,
    gstRate: 0,
    description: 'Ripe red desi tomatoes sourced daily.',
    image: createProductVisual({
      bg: '#f4ebe6',
      accent: '#9f3628',
      tag: 'FRESH PRODUCE',
      symbol: '🍅',
    }),
  },
  {
    id: 'p-2',
    name: 'Farm Eggs (White)',
    unit: '12 pcs tray',
    category: 'Fresh & Dairy',
    price: 92,
    gstRate: 0,
    description: 'Protein-rich table eggs packed safely.',
    image: createProductVisual({
      bg: '#f5f1e8',
      accent: '#7d623b',
      tag: 'DAILY ESSENTIALS',
      symbol: '🥚',
    }),
  },
  {
    id: 'p-3',
    name: 'Toned UHT Milk',
    unit: '1 L carton',
    category: 'Fresh & Dairy',
    price: 72,
    gstRate: 0,
    description: 'Long-life pasteurized milk, zero preservatives.',
    image: createProductVisual({
      bg: '#ebf1f4',
      accent: '#285673',
      tag: 'DAIRY · 0% GST',
      symbol: '🥛',
    }),
  },
  {
    id: 'p-4',
    name: 'Fresh Malai Paneer',
    unit: '200 g pack',
    category: 'Fresh & Dairy',
    price: 95,
    gstRate: 0,
    description: 'Soft pre-packaged cottage cheese block.',
    image: createProductVisual({
      bg: '#f2f0ea',
      accent: '#575046',
      tag: 'DAIRY · 0% GST',
      symbol: '🧀',
    }),
  },
  {
    id: 'p-5',
    name: 'Aged Basmati Rice',
    unit: '5 kg bag',
    category: 'Staples & Snacks',
    price: 540,
    gstRate: 5,
    description: 'Extra-long fragrant grain, ideal for pulao.',
    image: createProductVisual({
      bg: '#f3efe3',
      accent: '#6e5b2f',
      tag: 'STAPLES · 5% GST',
      symbol: '🍚',
    }),
  },
  {
    id: 'p-6',
    name: 'Chakki Whole Wheat Atta',
    unit: '5 kg bag',
    category: 'Staples & Snacks',
    price: 265,
    gstRate: 5,
    description: 'Stone-ground fiber-rich wheat flour.',
    image: createProductVisual({
      bg: '#f5ece1',
      accent: '#8a5628',
      tag: 'STAPLES · 5% GST',
      symbol: '🌾',
    }),
  },
  {
    id: 'p-7',
    name: 'Pure Cow Ghee',
    unit: '500 ml jar',
    category: 'Staples & Snacks',
    price: 380,
    gstRate: 5,
    description: 'Rich aromatic clarified butter.',
    image: createProductVisual({
      bg: '#f7f1df',
      accent: '#8f6a1e',
      tag: 'PACKAGED · 5% GST',
      symbol: '🧈',
    }),
  },
  {
    id: 'p-8',
    name: 'Darjeeling Leaf Tea',
    unit: '500 g pouch',
    category: 'Staples & Snacks',
    price: 310,
    gstRate: 5,
    description: 'Classic second-flush brisk black tea leaves.',
    image: createProductVisual({
      bg: '#eaf1ec',
      accent: '#28543d',
      tag: 'PACKAGED · 5% GST',
      symbol: '🍵',
    }),
  },
  {
    id: 'p-9',
    name: 'Classic Butter Cookies',
    unit: '200 g tin',
    category: 'Staples & Snacks',
    price: 120,
    gstRate: 5,
    description: 'Crisp oven-baked tea-time biscuits.',
    image: createProductVisual({
      bg: '#f6eee4',
      accent: '#8b5128',
      tag: 'SNACKS · 5% GST',
      symbol: '🍪',
    }),
  },
  {
    id: 'p-10',
    name: 'Herbal Bath Soap',
    unit: 'Pack of 4 × 100 g',
    category: 'Personal Care',
    price: 168,
    gstRate: 5,
    description: 'Neem & aloe moisturizing bathing bars.',
    image: createProductVisual({
      bg: '#e9f2f0',
      accent: '#245e53',
      tag: 'CARE · 5% GST',
      symbol: '🧼',
    }),
  },
  {
    id: 'p-11',
    name: 'Mint Care Toothpaste',
    unit: '200 g tube',
    category: 'Personal Care',
    price: 115,
    gstRate: 5,
    description: 'Daily cavity protection with fresh mint.',
    image: createProductVisual({
      bg: '#eaf0f6',
      accent: '#24507a',
      tag: 'CARE · 5% GST',
      symbol: '✨',
    }),
  },
  {
    id: 'p-12',
    name: 'Sparkling Cola Can Pack',
    unit: '6 × 300 ml',
    category: 'Beverages',
    price: 240,
    gstRate: 40,
    description: 'Aerated sweetened soft drink multipack.',
    image: createProductVisual({
      bg: '#f7eaeb',
      accent: '#8c2332',
      tag: 'AERATED · 40% GST',
      symbol: '🥤',
    }),
  },
  {
    id: 'p-13',
    name: 'Mixer Grinder 750W',
    unit: '3 Stainless Jars',
    category: 'Appliances',
    price: 3499,
    gstRate: 18,
    description: 'Heavy-duty copper motor for wet & dry grinding.',
    image: createProductVisual({
      bg: '#eceef2',
      accent: '#303949',
      tag: 'APPLIANCE · 18% GST',
      symbol: '🔌',
    }),
  },
  {
    id: 'p-14',
    name: 'Solo Microwave Oven 20L',
    unit: '700W · Mechanical Dial',
    category: 'Appliances',
    price: 5990,
    gstRate: 18,
    description: 'Quick reheating, defrosting & everyday cooking.',
    image: createProductVisual({
      bg: '#ebedf0',
      accent: '#2b323d',
      tag: 'APPLIANCE · 18% GST',
      symbol: '🔥',
    }),
  },
  {
    id: 'p-15',
    name: 'Frost-Free Refrigerator 260L',
    unit: 'Double Door · 3 Star',
    category: 'Appliances',
    price: 24990,
    gstRate: 18,
    description: 'Convertible inverter fridge with toughened shelves.',
    image: createProductVisual({
      bg: '#e8edf2',
      accent: '#243c52',
      tag: 'LARGE APPLIANCE',
      symbol: '🧊',
    }),
  },
  {
    id: 'p-16',
    name: 'Front-Load Washing Machine',
    unit: '7 kg · 1200 RPM',
    category: 'Appliances',
    price: 27490,
    gstRate: 18,
    description: 'In-built heater, hygiene steam & quick wash cycle.',
    image: createProductVisual({
      bg: '#ebeef3',
      accent: '#2e3f55',
      tag: 'LARGE APPLIANCE',
      symbol: '🧺',
    }),
  },
];
