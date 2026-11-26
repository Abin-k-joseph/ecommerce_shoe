/**
 * AURELIUS FOOTWEAR - MODERN E-COMMERCE JAVASCRIPT ENGINE
 * Catalog, Cart, Filtering (Men/Women & Categories), Product Details, & Checkout
 * Indian Rupee (₹ INR) Pricing & Indian (UK/IND) Sizing System
 */

/* ================= UTILITIES & FORMATTING ================= */
const FREE_SHIPPING_THRESHOLD = 2499;
const STANDARD_SHIPPING_FEE = 199;
const GST_TAX_RATE = 0.12; // 12% GST

function formatINR(val) {
  if (val === null || val === undefined) return '';
  return '₹' + Number(val).toLocaleString('en-IN');
}

/* ================= 1. PRODUCT CATALOG DATA ================= */
const PRODUCTS = [
  // --- MEN'S COLLECTION ---
  {
    id: 'oxford-red-sole',
    name: 'Oxford Red Sole',
    tagline: 'Handcrafted Italian full-grain calfskin with bevelled leather sole',
    gender: 'Men',
    category: 'Formal',
    price: 6999,
    originalPrice: 8999,
    rating: 4.9,
    reviewCount: 128,
    isBestSeller: true,
    isNew: false,
    description: 'The Oxford Red Sole is the benchmark of modern formal footwear. Cut from a single flawless piece of Italian calfskin leather with a hand-burnished finish and durable Goodyear-welted sole.',
    details: {
      material: 'Full-Grain Italian Calfskin',
      lining: 'Soft Calfskin Leather',
      sole: 'Closed-Channel Leather Sole',
      construction: 'Goodyear Welted',
      origin: 'Handcrafted in Italy'
    },
    colors: [
      { name: 'Classic Black', hex: '#111111', img: 0 },
      { name: 'Cognac Brown', hex: '#7c3f1d', img: 1 },
      { name: 'Deep Burgundy', hex: '#4a1525', img: 2 }
    ],
    sizes: [6, 7, 8, 9, 10, 11, 12],
    images: [
      'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1616406432452-07bc5938759d?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'men-phantom-sneaker',
    name: 'Phantom Minimalist Low-Top',
    tagline: 'Clean daily luxury sneaker in butter-soft Nappa leather',
    gender: 'Men',
    category: 'Sneakers',
    price: 4499,
    originalPrice: 5499,
    rating: 4.8,
    reviewCount: 214,
    isBestSeller: true,
    isNew: true,
    description: 'Designed for versatile everyday elegance. Handcrafted with smooth Nappa leather, memory foam insole, and durable Margom vulcanized rubber cupsole.',
    details: {
      material: 'Grade-A Nappa Leather',
      lining: 'Breathable Leather & Cushion Foam',
      sole: 'Vulcanized Rubber Cupsole',
      construction: 'Stitched Sidewall',
      origin: 'Civitanova Marche, Italy'
    },
    colors: [
      { name: 'Triple White', hex: '#f8fafc', img: 0 },
      { name: 'Stealth Black', hex: '#18181b', img: 1 },
      { name: 'Chalk & Gum', hex: '#e2e8f0', img: 2 }
    ],
    sizes: [6, 7, 8, 9, 10, 11, 12],
    images: [
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fGZvb3R3ZWFyfGVufDB8fDB8fHww'
    ]
  },
  {
    id: 'men-chelsea-noir-boot',
    name: 'Chelsea Noir Leather Boot',
    tagline: 'Timeless silhouette with elastic side gores and storm welt',
    gender: 'Men',
    category: 'Boots',
    price: 7499,
    originalPrice: 8999,
    rating: 5.0,
    reviewCount: 96,
    isBestSeller: true,
    isNew: false,
    description: 'The definitive Chelsea boot for every modern wardrobe. Features premium boxcalf leather, comfortable elastic side gussets, pull tabs, and studded Dainite rubber soles.',
    details: {
      material: 'French Boxcalf Leather',
      lining: 'Full Cowhide Lining',
      sole: 'Studded Dainite Rubber Sole',
      construction: '270° Goodyear Welt',
      origin: 'Handcrafted in Spain'
    },
    colors: [
      { name: 'Onyx Black', hex: '#111113', img: 0 },
      { name: 'Espresso Suede', hex: '#3d2b1f', img: 1 }
    ],
    sizes: [6, 7, 8, 9, 10, 11, 12],
    images: [
      'https://images.unsplash.com/photo-1605812860427-4024433a70fd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1529810313688-44ea1c2d81d3?q=80&w=941&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1546274498-e9bde117a82c?q=80&w=677&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]
  },
  {
    id: 'men-sovereign-horsebit-loafer',
    name: 'Sovereign Horsebit Loafer',
    tagline: 'Polished metal hardware on buttery water-resistant suede',
    gender: 'Men',
    category: 'Loafers',
    price: 5999,
    originalPrice: 7499,
    rating: 4.8,
    reviewCount: 67,
    isBestSeller: false,
    isNew: true,
    description: 'Effortless Mediterranean elegance. Hand-stitched apron with brushed brass hardware and flexible Blake-stitched oiled leather sole.',
    details: {
      material: 'Water-Resistant Calf Suede',
      lining: 'Soft Glove Leather',
      sole: 'Flexible Oiled Leather',
      construction: 'Blake Stitched',
      origin: 'Florence, Italy'
    },
    colors: [
      { name: 'Cacao Brown', hex: '#452c1e', img: 0 },
      { name: 'Midnight Navy', hex: '#0f172a', img: 1 },
      { name: 'Forest Green', hex: '#1b4332', img: 2 }
    ],
    sizes: [6, 7, 8, 9, 10, 11, 12],
    images: [
      'https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1628253747716-0c4f5c90fdda?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1605408499391-6368c628ef42?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1588361861040-ac9b1018f6d5?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]
  },
  {
    id: 'men-valenti-monkstrap',
    name: 'Valenti Double Monkstrap',
    tagline: 'Burnished dual buckle dress shoe with chiselled toe',
    gender: 'Men',
    category: 'Formal',
    price: 6499,
    originalPrice: 7999,
    rating: 4.9,
    reviewCount: 84,
    isBestSeller: true,
    isNew: false,
    description: 'Chiselled square-almond toe, custom silver-tone buckles, and hand-finished vegetable-tanned Italian leather with deep rich patina.',
    details: {
      material: 'Vegetable-Tanned Tuscan Calf',
      lining: 'Natural Calfskin',
      sole: 'Bevelled Leather Sole',
      construction: 'Goodyear Welted',
      origin: 'Marche, Italy'
    },
    colors: [
      { name: 'Dark Walnut', hex: '#2e1c14', img: 0 },
      { name: 'Gloss Black', hex: '#0f0f10', img: 1 }
    ],
    sizes: [6, 7, 8, 9, 10, 11, 12],
    images: [
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1723082053696-f94b182d4693?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]
  },
  {
    id: 'men-chronos-runner',
    name: 'Chronos Street Runner',
    tagline: 'Technical stretch knit merged with nubuck leather overlays',
    gender: 'Men',
    category: 'Sneakers',
    price: 4999,
    originalPrice: 6299,
    rating: 4.7,
    reviewCount: 52,
    isBestSeller: false,
    isNew: true,
    description: 'Modern lifestyle running shoe featuring breathable knit uppers, structured nubuck overlays, and ultra-light shock-absorbing EVA cushion outsoles.',
    details: {
      material: 'Engineered Knit & Italian Nubuck',
      lining: 'Moisture-Wicking Mesh',
      sole: 'Ultra-Light EVA Cushion Sole',
      construction: 'Ergonomic Sock Fit',
      origin: 'Montebelluna, Italy'
    },
    colors: [
      { name: 'Triple Carbon', hex: '#1e1e24', img: 0 },
      { name: 'Ash Grey', hex: '#64748b', img: 1 }
    ],
    sizes: [6, 7, 8, 9, 10, 11, 12],
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'men-vanguard-combat-boot',
    name: 'Vanguard Rugged Combat Boot',
    tagline: 'Heavy-duty pebble grain leather with durable lug tread',
    gender: 'Men',
    category: 'Boots',
    price: 7999,
    originalPrice: 9499,
    rating: 4.9,
    reviewCount: 71,
    isBestSeller: false,
    isNew: true,
    description: 'Weatherproof pebble-grain cowhide leather, brass speed hooks, gusseted tongue, and heavy Commando lug sole for maximum grip in any terrain.',
    details: {
      material: 'Pebble-Grain Cowhide Leather',
      lining: 'Insulated Calfskin Lining',
      sole: 'Commando Lug Rubber Outsole',
      construction: '360° Storm Welt',
      origin: 'Northamptonshire, England'
    },
    colors: [
      { name: 'Matte Coal', hex: '#1c1c1e', img: 0 },
      { name: 'Oxblood Red', hex: '#3f1a24', img: 1 }
    ],
    sizes: [6, 7, 8, 9, 10, 11, 12],
    images: [
      'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1465453869711-7e174808ace9?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]
  },
  {
    id: 'men-captoe-derby',
    name: 'Executive Cap-Toe Derby',
    tagline: 'Versatile open-laced dress derby in hand-buffed calfskin',
    gender: 'Men',
    category: 'Formal',
    price: 5499,
    originalPrice: 6999,
    rating: 4.8,
    reviewCount: 45,
    isBestSeller: false,
    isNew: false,
    description: 'Clean double-stitched toe cap in hand-burnished Italian calfskin with comfortable open lacing for business and evening wear.',
    details: {
      material: 'Burnished Italian Calfskin',
      lining: 'Drum-Dyed Calf Lining',
      sole: 'Leather Sole with Rubber Heel Tap',
      construction: 'Goodyear Welted',
      origin: 'Florence, Italy'
    },
    colors: [
      { name: 'Chestnut Brown', hex: '#5c3317', img: 0 },
      { name: 'Midnight Black', hex: '#111113', img: 1 }
    ],
    sizes: [6, 7, 8, 9, 10, 11, 12],
    images: [
      'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=1000&q=80'
    ]
  },

  // --- WOMEN'S COLLECTION ---
  {
    id: 'women-stiletto-pump',
    name: 'Aria Pointed-Toe Stiletto Pump',
    tagline: 'Classic 85mm pointed heel in butter-soft Italian patent leather',
    gender: 'Women',
    category: 'Heels',
    price: 5499,
    originalPrice: 6899,
    rating: 4.9,
    reviewCount: 156,
    isBestSeller: true,
    isNew: false,
    description: 'An iconic silhouette tailored for modern sophistication. Features a sculpted 85mm stiletto heel, padded leather footbed for all-day comfort, and sleek pointed toe.',
    details: {
      material: 'Gloss Patent Leather & Kidskin',
      lining: 'Padded Italian Leather Insole',
      sole: 'Natural Lacquered Leather Sole',
      construction: 'Handcrafted Blake',
      origin: 'Milano, Italy'
    },
    colors: [
      { name: 'Gloss Noir', hex: '#111111', img: 0 },
      { name: 'Nude Blush', hex: '#e8c4b8', img: 1 },
      { name: 'Crimson Scarlet', hex: '#991b1b', img: 2 }
    ],
    sizes: [3, 4, 5, 6, 7, 8],
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1581101767113-1677fc2beaa8?auto=format&fit=crop&w=1000&q=80',
      'https://plus.unsplash.com/premium_photo-1673977133185-a460c4744cec?q=80&w=690&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'women-nova-platform-sneaker',
    name: 'Nova Platform Court Sneaker',
    tagline: 'Modern elevated platform sneaker with perforated calf leather',
    gender: 'Women',
    category: 'Sneakers',
    price: 3999,
    originalPrice: 4999,
    rating: 4.8,
    reviewCount: 198,
    isBestSeller: true,
    isNew: true,
    description: 'Effortless style meets maximum comfort. Crisp white full-grain calf leather with subtle metallic heel tab and lightweight 35mm cushion platform sole.',
    details: {
      material: 'Full-Grain White Calfskin',
      lining: 'Breathable Cotton & Leather Insole',
      sole: '35mm Lightweight Cushion Platform',
      construction: 'Stitched Rubber Outsole',
      origin: 'Porto, Portugal'
    },
    colors: [
      { name: 'Optic White / Gold', hex: '#f8fafc', img: 0 },
      { name: 'White / Rose', hex: '#fbcfe8', img: 1 },
      { name: 'All White', hex: '#ffffff', img: 2 }
    ],
    sizes: [3, 4, 5, 6, 7, 8],
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'women-chelsea-ankle-boot',
    name: 'Sloane Leather Chelsea Ankle Boot',
    tagline: 'Chic tailored ankle boot with bevelled low block heel',
    gender: 'Women',
    category: 'Boots',
    price: 6499,
    originalPrice: 7999,
    rating: 4.9,
    reviewCount: 88,
    isBestSeller: true,
    isNew: false,
    description: 'The ultimate versatile everyday boot. Premium supple calf leather with elasticated side panels, pull tabs, and non-slip rubber grip sole.',
    details: {
      material: 'Grade-A Smooth Calf Leather',
      lining: 'Soft Leather Sock Lining',
      sole: '40mm Stacked Leather & Rubber Sole',
      construction: 'Blake Stitched',
      origin: 'Handmade in Spain'
    },
    colors: [
      { name: 'Pitch Black', hex: '#18181b', img: 3},
      { name: 'Warm Taupe Suede', hex: '#a89f91', img: 0}
    ],
    sizes: [3, 4, 5, 6, 7, 8],
    images: [
      'https://plus.unsplash.com/premium_photo-1673818515821-a795608f7cb0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://plus.unsplash.com/premium_photo-1671028365111-cec8e5a95a87?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1744349344696-0d0d0b211a41?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1662280700165-129b82569b88?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]
  },
  {
    id: 'women-verona-block-heel',
    name: 'Verona Ankle-Strap Block Heel',
    tagline: 'Refined 60mm block heel with delicate buckled ankle strap',
    gender: 'Women',
    category: 'Heels',
    price: 4999,
    originalPrice: 5999,
    rating: 4.8,
    reviewCount: 62,
    isBestSeller: false,
    isNew: true,
    description: 'Perfect balance of stability and modern glamour. Supple Italian leather straps, sturdy 60mm block heel, and cushioned footbed.',
    details: {
      material: 'Italian Nappa Leather',
      lining: 'Cushioned Leather Footbed',
      sole: 'Non-Slip Leather Sole',
      construction: 'Cemented & Stitched',
      origin: 'Marche, Italy'
    },
    colors: [
      { name: 'Caramel Tan', hex: '#b45309', img: 2 },
      { name: 'Midnight Black', hex: '#0f172a', img: 1 },
      { name: 'Ivory Cream', hex: '#fef3c7', img: 3 }
    ],
    sizes: [3, 4, 5, 6, 7, 8],
    images: [
      'https://images.unsplash.com/photo-1777980652216-68112200e3c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1777980774762-2c4cdc387b09?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1777980336254-beab4c6ee05b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1777980808159-eaa046ce8068?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]
  },
  {
    id: 'women-parisienne-ballet-flat',
    name: 'Parisienne Soft Leather Ballet Flat',
    tagline: 'Ultra-flexible glove leather with delicate bow detail',
    gender: 'Women',
    category: 'Flats',
    price: 3499,
    originalPrice: 4299,
    rating: 4.9,
    reviewCount: 112,
    isBestSeller: true,
    isNew: false,
    description: 'Designed for glove-like comfort right out of the box. Soft unlined lambskin, rounded toe with waxed cord bow, and flexible split-leather sole.',
    details: {
      material: 'Butter-Soft Lambskin Leather',
      lining: 'Padded Foam Leather Insole',
      sole: 'Flexible Rubber-Injected Leather Sole',
      construction: 'Sacchetto Construction',
      origin: 'Florence, Italy'
    },
    colors: [
      { name: 'Soft Taupe', hex: '#a39b8b', img: 0 },
      { name: 'Ebony Black', hex: '#18181b', img: 1 },
      { name: 'Cherry Red', hex: '#b91c1c', img: 2 }
    ],
    sizes: [3, 4, 5, 6, 7, 8],
    images: [
      'https://images.unsplash.com/photo-1538182106335-2e501f0a8e78?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'women-capri-suede-mule',
    name: 'Capri Slip-On Suede Mule',
    tagline: 'Effortless slip-on silhouette in velvety Italian suede',
    gender: 'Women',
    category: 'Loafers',
    price: 3999,
    originalPrice: 4799,
    rating: 4.7,
    reviewCount: 48,
    isBestSeller: false,
    isNew: true,
    description: 'Backless slip-on mule featuring a modern square-toe profile, rich water-resistant suede, and a cushioned leather footbed for relaxed warm-weather chic.',
    details: {
      material: 'Italian Velour Suede',
      lining: 'Smooth Calfskin Lining',
      sole: 'Natural Leather Sole',
      construction: 'Blake Stitched',
      origin: 'Naples, Italy'
    },
    colors: [
      { name: 'Sand Beige', hex: '#d4b996', img: 0 },

    ],
    sizes: [3, 4, 5, 6, 7, 8],
    images: [
      'https://images.unsplash.com/photo-1577999499505-a4b64aaa9066?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1718365838166-cbccca15fcc2?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1613662632164-7f2b081a5b46?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      'https://images.unsplash.com/photo-1718365837137-13cbd931068a?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
    ]
  }
];

const getProductById = id => PRODUCTS.find(p => p.id === id);

/* ================= 2. CART ENGINE & LOCALSTORAGE ================= */
const PROMOS = {
  'SALE20': { discount: 0.20, label: 'Spring Sale 20% Off' },
  'WELCOME10': { discount: 0.10, label: 'Welcome 10% Off' },
  'FREESHIP': { discount: 0, freeShipping: true, label: 'Free Express Shipping' }
};

const Cart = {
  getItems: () => JSON.parse(localStorage.getItem('aur_cart') || '[]'),
  saveItems: (items) => {
    localStorage.setItem('aur_cart', JSON.stringify(items));
    Cart.updateBadge();
  },
  addItem: (productId, size, colorName, qty = 1) => {
    const product = getProductById(productId);
    if (!product) return;
    const items = Cart.getItems();
    const existing = items.find(i => i.productId === productId && String(i.size) === String(size) && i.color === colorName);
    if (existing) {
      existing.quantity += qty;
    } else {
      const colorObj = product.colors.find(c => c.name === colorName) || product.colors[0];
      items.push({
        id: `${productId}_${size}_${colorName}`.replace(/\s+/g, '-'),
        productId,
        name: product.name,
        gender: product.gender,
        category: product.category,
        price: product.price,
        size,
        color: colorName,
        image: product.images[colorObj.img || 0],
        quantity: qty
      });
    }
    Cart.saveItems(items);
    Cart.toast(`Added to Cart: ${product.name} (IND ${size})`, product.images[0]);
  },
  removeItem: (id) => Cart.saveItems(Cart.getItems().filter(i => i.id !== id)),
  updateQty: (id, qty) => {
    if (qty <= 0) return Cart.removeItem(id);
    const items = Cart.getItems();
    const item = items.find(i => i.id === id);
    if (item) { item.quantity = Math.min(qty, 10); Cart.saveItems(items); }
  },
  clear: () => {
    localStorage.removeItem('aur_cart');
    Cart.updateBadge();
  },
  getTotals: () => {
    const items = Cart.getItems();
    const subtotal = items.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    const promoCode = localStorage.getItem('aur_promo');
    let discount = 0;
    if (promoCode && PROMOS[promoCode]) discount = Math.round(subtotal * (PROMOS[promoCode].discount || 0));
    const discounted = Math.max(0, subtotal - discount);
    const shipping = subtotal > 0 ? (subtotal >= FREE_SHIPPING_THRESHOLD || PROMOS[promoCode]?.freeShipping ? 0 : STANDARD_SHIPPING_FEE) : 0;
    const tax = subtotal > 0 ? Math.round(discounted * GST_TAX_RATE) : 0;
    return { 
      subtotal, 
      discount, 
      promoCode, 
      shipping, 
      tax, 
      total: discounted + shipping + tax, 
      remainingFree: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal) 
    };
  },
  applyPromo: (code) => {
    const formatted = code.trim().toUpperCase();
    if (PROMOS[formatted]) {
      localStorage.setItem('aur_promo', formatted);
      Cart.toast(`Discount Applied: ${PROMOS[formatted].label}`);
      return true;
    }
    Cart.toast('Invalid promo coupon code');
    return false;
  },
  removePromo: () => {
    localStorage.removeItem('aur_promo');
    Cart.updateBadge();
  },
  updateBadge: () => {
    const count = Cart.getItems().reduce((t, i) => t + i.quantity, 0);
    document.querySelectorAll('.cart-badge-count').forEach(b => {
      b.textContent = count;
      b.classList.toggle('hidden', count === 0);
    });
  },
  toast: (msg, img) => {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const t = document.createElement('div');
    t.className = 'ecom-toast';
    t.innerHTML = `
      ${img ? `<img src="${img}" class="toast-img" alt=""/>` : ''}
      <div class="toast-content"><div class="toast-title">Shopping Cart</div><div class="toast-msg">${msg}</div></div>
      <a href="cart.html" class="toast-link">View Cart</a>
      <button class="toast-close" aria-label="Close">&times;</button>
    `;
    t.querySelector('.toast-close').onclick = () => t.remove();
    container.appendChild(t);
    requestAnimationFrame(() => t.classList.add('toast-show'));
    setTimeout(() => { t.classList.remove('toast-show'); setTimeout(() => t.remove(), 3500); }, 3500);
  }
};

/* ================= 3. UI RENDERING & CARD GENERATOR ================= */
function renderCard(p) {
  const discountPercent = p.originalPrice ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) : 0;
  return `
    <div class="product-card" data-id="${p.id}" data-gender="${p.gender}" data-category="${p.category}">
      <div class="card-media-wrap">
        <a href="product-detail.html?id=${p.id}" class="card-img-link" aria-label="View ${p.name}">
          <img src="${p.images[0]}" alt="${p.name}" class="card-primary-img" loading="lazy" />
          ${p.images[1] ? `<img src="${p.images[1]}" alt="${p.name}" class="card-hover-img" loading="lazy" />` : ''}
        </a>
        <div class="card-badges">
          ${discountPercent > 0 ? `<span class="badge badge-sale">-${discountPercent}%</span>` : ''}
          ${p.isNew ? '<span class="badge badge-new">New</span>' : ''}
          ${p.isBestSeller ? '<span class="badge badge-hot">Popular</span>' : ''}
        </div>
        <div class="card-quick-actions">
          <button class="btn btn-primary btn-sm quick-add" data-id="${p.id}" aria-label="Add ${p.name} to Cart">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
            + Quick Add
          </button>
        </div>
      </div>
      <div class="card-info">
        <div class="card-sub-info">
          <span class="card-gender-cat">${p.gender} &bull; ${p.category}</span>
          <div class="card-rating">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <span>${p.rating}</span>
            <span class="review-num">(${p.reviewCount})</span>
          </div>
        </div>
        <h3 class="card-title"><a href="product-detail.html?id=${p.id}">${p.name}</a></h3>
        <p class="card-tagline">${p.tagline}</p>
        
        <div class="card-colors-row">
          ${p.colors.map(c => `<span class="card-color-dot" style="background-color: ${c.hex};" title="${c.name}"></span>`).join('')}
        </div>

        <div class="card-footer">
          <div class="card-price-wrap">
            <span class="card-price">${formatINR(p.price)}</span>
            ${p.originalPrice ? `<span class="card-price-original">${formatINR(p.originalPrice)}</span>` : ''}
          </div>
          <a href="product-detail.html?id=${p.id}" class="card-view-link">Details &rarr;</a>
        </div>
      </div>
    </div>
  `;
}

// Global Quick-Add
document.addEventListener('click', e => {
  const btn = e.target.closest('.quick-add');
  if (btn) {
    const p = getProductById(btn.dataset.id);
    if (p) {
      const defaultSize = p.sizes[Math.floor(p.sizes.length / 2)] || p.sizes[0];
      Cart.addItem(p.id, defaultSize, p.colors[0].name, 1);
    }
  }
});

/* ================= 4. PAGE CONTROLLERS ================= */

// Global Navigation, Mobile Drawer & Live Search
function initGlobal() {
  Cart.updateBadge();
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => header?.classList.toggle('scrolled', window.scrollY > 20));

  // Drawer
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('mobile-drawer-overlay');
  const openDrawer = () => { drawer?.classList.add('active'); overlay?.classList.add('active'); };
  const closeDrawer = () => { drawer?.classList.remove('active'); overlay?.classList.remove('active'); };
  document.getElementById('hamburger-toggle')?.addEventListener('click', openDrawer);
  document.getElementById('drawer-close-btn')?.addEventListener('click', closeDrawer);
  overlay?.addEventListener('click', closeDrawer);

  // Search Modal
  const searchModal = document.getElementById('search-modal-overlay');
  const searchInput = document.getElementById('search-modal-input');
  const searchResults = document.getElementById('search-results-container');
  const openSearch = () => { searchModal?.classList.add('active'); searchInput?.focus(); };
  const closeSearch = () => searchModal?.classList.remove('active');

  document.querySelectorAll('.search-trigger-btn').forEach(b => b.addEventListener('click', openSearch));
  document.getElementById('search-modal-close')?.addEventListener('click', closeSearch);
  searchModal?.addEventListener('click', e => { if (e.target === searchModal) closeSearch(); });

  searchInput?.addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) {
      searchResults.innerHTML = '<div class="text-center" style="padding:2rem; color:var(--text-muted);">Type product name, category (Men, Women, Sneakers, Heels)...</div>';
      return;
    }
    const matches = PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q) || 
      p.gender.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q)
    );
    searchResults.innerHTML = matches.length ? matches.map(p => `
      <a href="product-detail.html?id=${p.id}" class="search-result-item">
        <img src="${p.images[0]}" class="search-result-thumb" alt="${p.name}"/>
        <div class="search-result-info">
          <h4>${p.name}</h4>
          <span class="search-meta">${p.gender} &bull; ${p.category} &bull; ${formatINR(p.price)}</span>
        </div>
      </a>
    `).join('') : '<div class="text-center" style="padding:2rem; color:var(--text-muted);">No products found matching your search.</div>';
  });

  // Newsletter
  document.getElementById('newsletter-form')?.addEventListener('submit', e => {
    e.preventDefault();
    Cart.toast('Thanks for subscribing! Use code WELCOME10 for 10% off.');
    e.target.innerHTML = '<div style="color:var(--color-primary); padding:1rem 0; font-weight:600;">You are subscribed! Coupon code WELCOME10 is active.</div>';
  });
}

// 1. Home Page Controller
function initHome() {
  const grid = document.getElementById('home-featured-grid');
  if (!grid) return;

  const renderTab = (type) => {
    let items = [];
    if (type === 'men') {
      items = PRODUCTS.filter(p => p.gender === 'Men');
    } else if (type === 'women') {
      items = PRODUCTS.filter(p => p.gender === 'Women');
    } else if (type === 'new') {
      items = PRODUCTS.filter(p => p.isNew);
    } else {
      // bestsellers default
      items = PRODUCTS.filter(p => p.isBestSeller);
    }
    grid.innerHTML = items.slice(0, 8).map(renderCard).join('');
  };

  renderTab('bestsellers');

  document.querySelectorAll('.collection-tab-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.collection-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTab(btn.dataset.tab);
    };
  });
}

// 2. Shop Page Controller (Comprehensive Men / Women & Category Filtering)
function initShop() {
  const grid = document.getElementById('shop-product-grid');
  if (!grid) return;

  // Read URL query parameters
  const urlParams = new URLSearchParams(location.search);
  const initialCategory = urlParams.get('category') || urlParams.get('gender') || 'All';

  const minShoePrice = PRODUCTS.length ? Math.min(...PRODUCTS.map(p => p.price)) : 3499;
  const maxShoePrice = PRODUCTS.length ? Math.max(...PRODUCTS.map(p => p.price)) : 10000;
  const sliderCeiling = Math.max(10000, Math.ceil(maxShoePrice / 1000) * 1000);

  const state = {
    cat: initialCategory,
    style: 'All',
    maxPrice: minShoePrice,
    sort: 'featured',
    limit: 12,
    search: ''
  };

  // Sync Price Slider UI elements
  const priceSlider = document.getElementById('price-range-slider');
  const priceVal = document.getElementById('price-range-val');
  const minLabel = document.getElementById('price-range-min-label');
  const maxLabel = document.getElementById('price-range-max-label');

  if (priceSlider) {
    priceSlider.min = minShoePrice;
    priceSlider.max = sliderCeiling;
    priceSlider.value = minShoePrice;
  }
  if (priceVal) priceVal.textContent = formatINR(minShoePrice);
  if (minLabel) minLabel.textContent = formatINR(minShoePrice);
  if (maxLabel) maxLabel.textContent = formatINR(sliderCeiling);

  const updateCategoryCounts = () => {
    const countAll = PRODUCTS.length;
    const countMen = PRODUCTS.filter(p => p.gender === 'Men').length;
    const countWomen = PRODUCTS.filter(p => p.gender === 'Women').length;
    
    document.querySelectorAll('[data-count-cat]').forEach(el => {
      const cat = el.dataset.countCat;
      if (cat === 'All') el.textContent = `(${countAll})`;
      if (cat === 'Men') el.textContent = `(${countMen})`;
      if (cat === 'Women') el.textContent = `(${countWomen})`;
    });
  };

  const render = () => {
    let list = PRODUCTS.filter(p => {
      // 1. Gender/Category filter
      const target = state.cat.toLowerCase();
      if (target !== 'all') {
        const matchesGender = p.gender.toLowerCase() === target;
        const matchesCategory = p.category.toLowerCase() === target;
        if (!matchesGender && !matchesCategory) return false;
      }

      // 2. Sub-style filter if selected
      if (state.style !== 'All' && p.category.toLowerCase() !== state.style.toLowerCase()) {
        return false;
      }

      // 3. Price Filter (matches shoes <= state.maxPrice)
      if (p.price > state.maxPrice) return false;

      // 4. Search input
      if (state.search) {
        const q = state.search;
        const match = p.name.toLowerCase().includes(q) || 
                      p.category.toLowerCase().includes(q) || 
                      p.gender.toLowerCase().includes(q) ||
                      p.tagline.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    });

    // Sorting
    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (state.sort === 'newest') list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));

    // Update count display
    const countDisplay = document.getElementById('shop-count-display');
    if (countDisplay) {
      countDisplay.textContent = `Showing ${Math.min(state.limit, list.length)} of ${list.length} products`;
    }

    // Header Title Update
    const catalogTitle = document.getElementById('shop-category-heading');
    if (catalogTitle) {
      if (state.cat.toLowerCase() === 'men') {
        catalogTitle.textContent = "Men's Footwear Collection";
      } else if (state.cat.toLowerCase() === 'women') {
        catalogTitle.textContent = "Women's Footwear Collection";
      } else if (state.cat !== 'All') {
        catalogTitle.textContent = `${state.cat} Collection`;
      } else {
        catalogTitle.textContent = 'All Footwear Collections';
      }
    }

    // Render cards or empty state
    if (list.length) {
      grid.innerHTML = list.slice(0, state.limit).map(renderCard).join('');
    } else {
      grid.innerHTML = `
        <div class="empty-catalog-state" style="grid-column: 1 / -1;">
          <div class="empty-icon">👟</div>
          <h3>No products match your filters</h3>
          <p>Try increasing your max price filter or adjusting your search term.</p>
          <button id="rst-btn" class="btn btn-primary btn-sm" style="margin-top: 1rem;">Reset All Filters</button>
        </div>
      `;
      document.getElementById('rst-btn')?.addEventListener('click', reset);
    }

    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
      loadMoreBtn.style.display = list.length > state.limit ? 'inline-flex' : 'none';
    }
  };

  const reset = () => {
    state.cat = 'All';
    state.style = 'All';
    state.maxPrice = minShoePrice;
    state.sort = 'featured';
    state.limit = 12;
    state.search = '';

    const searchInput = document.getElementById('shop-search-input');
    if (searchInput) searchInput.value = '';

    if (priceSlider) priceSlider.value = minShoePrice;
    if (priceVal) priceVal.textContent = formatINR(minShoePrice);

    document.querySelectorAll('.category-filter-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.category === 'All');
    });
    document.querySelectorAll('.style-chip-btn').forEach(b => b.classList.remove('active'));
    
    // Clear URL query param quietly
    if (window.history.pushState) {
      window.history.pushState(null, '', window.location.pathname);
    }

    render();
  };

  // Bind Category Buttons
  document.querySelectorAll('.category-filter-btn').forEach(b => {
    b.onclick = () => {
      document.querySelectorAll('.category-filter-btn').forEach(btn => btn.classList.remove('active'));
      b.classList.add('active');
      state.cat = b.dataset.category;
      render();
    };
  });

  // Bind Style Filter Chips (Sneakers, Boots, Loafers, Formal, Heels, Flats)
  document.querySelectorAll('.style-chip-btn').forEach(b => {
    b.onclick = () => {
      const isAlreadyActive = b.classList.contains('active');
      document.querySelectorAll('.style-chip-btn').forEach(btn => btn.classList.remove('active'));
      if (!isAlreadyActive) {
        b.classList.add('active');
        state.style = b.dataset.style;
      } else {
        state.style = 'All';
      }
      render();
    };
  });

  // Price Slider
  priceSlider?.addEventListener('input', e => {
    state.maxPrice = Number(e.target.value);
    if (priceVal) priceVal.textContent = formatINR(state.maxPrice);
    render();
  });

  // Search
  document.getElementById('shop-search-input')?.addEventListener('input', e => {
    state.search = e.target.value.toLowerCase().trim();
    render();
  });

  // Sort
  document.getElementById('shop-sort-select')?.addEventListener('change', e => {
    state.sort = e.target.value;
    render();
  });

  // Reset Button & Load More
  document.getElementById('clear-filters-btn')?.addEventListener('click', reset);
  document.getElementById('load-more-btn')?.addEventListener('click', () => {
    state.limit += 6;
    render();
  });

  // Highlight initial category based on state.cat
  if (state.cat !== 'All') {
    document.querySelectorAll('.category-filter-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.category.toLowerCase() === state.cat.toLowerCase());
    });
  }

  updateCategoryCounts();
  render();
}

// 3. Product Detail Page Controller
function initPDP() {
  const container = document.getElementById('pdp-container');
  if (!container) return;

  const id = new URLSearchParams(location.search).get('id') || 'oxford-red-sole';
  const p = getProductById(id) || PRODUCTS[0];

  document.title = `${p.name} | Aurelius Footwear Store`;
  
  const titleEl = document.getElementById('pdp-title');
  if (titleEl) titleEl.textContent = p.name;

  const catEl = document.getElementById('pdp-category');
  if (catEl) catEl.textContent = `${p.gender}'s Footwear • ${p.category}`;

  const breadcrumbCat = document.getElementById('pdp-breadcrumb-category');
  if (breadcrumbCat) {
    breadcrumbCat.textContent = `${p.gender}'s Collection`;
    breadcrumbCat.href = `shop.html?category=${p.gender}`;
  }

  const breadcrumbName = document.getElementById('pdp-breadcrumb-name');
  if (breadcrumbName) breadcrumbName.textContent = p.name;

  const priceEl = document.getElementById('pdp-price');
  if (priceEl) priceEl.textContent = formatINR(p.price);

  const origPrice = document.getElementById('pdp-price-original');
  if (origPrice) {
    origPrice.style.display = p.originalPrice ? 'inline' : 'none';
    origPrice.textContent = formatINR(p.originalPrice);
  }

  const saveTag = document.getElementById('pdp-save-badge');
  if (saveTag) {
    if (p.originalPrice) {
      const pct = Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
      saveTag.textContent = `Save ${pct}%`;
      saveTag.style.display = 'inline-block';
    } else {
      saveTag.style.display = 'none';
    }
  }

  const descEl = document.getElementById('pdp-description');
  if (descEl) descEl.textContent = p.description;

  const ratingNum = document.getElementById('pdp-rating-num');
  if (ratingNum) ratingNum.textContent = p.rating;

  const reviewCount = document.getElementById('pdp-review-count');
  if (reviewCount) reviewCount.textContent = `(${p.reviewCount} customer reviews)`;

  // Main Image & Gallery
  const mainImg = document.getElementById('pdp-main-image');
  if (mainImg) {
    mainImg.src = p.images[0];
    mainImg.alt = p.name;
  }

  // Thumbnails
  const thumbStrip = document.getElementById('pdp-thumbnails-strip');
  if (thumbStrip) {
    thumbStrip.innerHTML = p.images.map((img, i) => `
      <button class="pdp-thumbnail-btn ${i === 0 ? 'active' : ''}" data-idx="${i}" aria-label="View photo ${i + 1}">
        <img src="${img}" alt="${p.name} view ${i + 1}"/>
      </button>
    `).join('');

    thumbStrip.querySelectorAll('.pdp-thumbnail-btn').forEach(btn => {
      btn.onclick = () => {
        thumbStrip.querySelectorAll('.pdp-thumbnail-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (mainImg) mainImg.src = p.images[btn.dataset.idx];
      };
    });
  }

  // Color Swatches
  let selColor = p.colors[0].name;
  const swatchBox = document.getElementById('pdp-color-swatches');
  const colorLabel = document.getElementById('pdp-selected-color-label');
  if (colorLabel) colorLabel.textContent = selColor;

  if (swatchBox) {
    swatchBox.innerHTML = p.colors.map((c, i) => `
      <button class="color-swatch-btn ${i === 0 ? 'active' : ''}" style="background-color:${c.hex}" data-color="${c.name}" data-img="${c.img || 0}" title="${c.name}" aria-label="${c.name}">
      </button>
    `).join('');

    swatchBox.querySelectorAll('.color-swatch-btn').forEach(b => {
      b.onclick = () => {
        swatchBox.querySelectorAll('.color-swatch-btn').forEach(btn => btn.classList.remove('active'));
        b.classList.add('active');
        selColor = b.dataset.color;
        if (colorLabel) colorLabel.textContent = selColor;
        const imgIdx = Number(b.dataset.img);
        if (p.images[imgIdx] && mainImg) mainImg.src = p.images[imgIdx];
      };
    });
  }

  // Indian Size Grid
  let selSize = p.sizes[Math.floor(p.sizes.length / 2)] || p.sizes[0];
  const sizeGrid = document.getElementById('pdp-size-grid');
  const sizeLabel = document.getElementById('pdp-selected-size-label');
  if (sizeLabel) sizeLabel.textContent = `IND ${selSize}`;

  if (sizeGrid) {
    sizeGrid.innerHTML = p.sizes.map(s => `
      <button class="pdp-size-btn ${s === selSize ? 'active' : ''}" data-size="${s}">
        IND ${s}
      </button>
    `).join('');

    sizeGrid.querySelectorAll('.pdp-size-btn').forEach(b => {
      b.onclick = () => {
        sizeGrid.querySelectorAll('.pdp-size-btn').forEach(btn => btn.classList.remove('active'));
        b.classList.add('active');
        selSize = Number(b.dataset.size);
        if (sizeLabel) sizeLabel.textContent = `IND ${selSize}`;
      };
    });
  }

  // Quantity Stepper
  let qty = 1;
  const qtyInput = document.getElementById('pdp-qty-input');
  document.getElementById('pdp-qty-minus')?.addEventListener('click', () => {
    if (qty > 1) { qty--; if (qtyInput) qtyInput.value = qty; }
  });
  document.getElementById('pdp-qty-plus')?.addEventListener('click', () => {
    if (qty < 10) { qty++; if (qtyInput) qtyInput.value = qty; }
  });

  // Accordions
  document.querySelectorAll('.accordion-trigger').forEach(t => {
    t.onclick = () => t.closest('.accordion-item')?.classList.toggle('open');
  });

  // Specs
  const specsList = document.getElementById('pdp-specs-list');
  if (specsList) {
    specsList.innerHTML = `
      <li><span>Material</span><strong>${p.details.material}</strong></li>
      <li><span>Lining</span><strong>${p.details.lining}</strong></li>
      <li><span>Sole</span><strong>${p.details.sole}</strong></li>
      <li><span>Construction</span><strong>${p.details.construction}</strong></li>
      <li><span>Origin</span><strong>${p.details.origin}</strong></li>
    `;
  }

  // Add to Bag & Buy Now Buttons
  document.getElementById('pdp-add-to-bag-btn')?.addEventListener('click', () => {
    Cart.addItem(p.id, selSize, selColor, qty);
  });
  document.getElementById('pdp-buy-now-btn')?.addEventListener('click', () => {
    Cart.addItem(p.id, selSize, selColor, qty);
    location.href = 'checkout.html';
  });

  // Related Products Grid
  const relatedGrid = document.getElementById('pdp-related-grid');
  if (relatedGrid) {
    const related = PRODUCTS.filter(item => item.id !== p.id && item.gender === p.gender)
      .concat(PRODUCTS.filter(item => item.id !== p.id))
      .slice(0, 4);
    relatedGrid.innerHTML = related.map(renderCard).join('');
  }
}

// 4. Cart Page Controller
function initCart() {
  const container = document.getElementById('cart-items-list');
  if (!container) return;

  const render = () => {
    const items = Cart.getItems();
    const t = Cart.getTotals();
    const emptyView = document.getElementById('cart-empty-view');
    const layout = document.getElementById('cart-full-layout');

    if (!items.length) {
      if (layout) layout.style.display = 'none';
      if (emptyView) emptyView.style.display = 'block';
      return;
    }
    if (layout) layout.style.display = 'grid';
    if (emptyView) emptyView.style.display = 'none';

    container.innerHTML = items.map(item => `
      <div class="cart-item-row">
        <div class="cart-item-info">
          <img src="${item.image}" class="cart-item-img" alt="${item.name}"/>
          <div class="cart-item-meta">
            <h4>${item.name}</h4>
            <p>Size: IND ${item.size} &bull; Color: ${item.color}</p>
            <span class="cart-mobile-price">${formatINR(item.price)} each</span>
          </div>
        </div>
        <div class="cart-item-price">${formatINR(item.price)}</div>
        <div>
          <div class="qty-stepper" style="max-width:110px; height:38px;">
            <button class="qty-btn" onclick="Cart.updateQty('${item.id}', ${item.quantity - 1}); initCart();" aria-label="Decrease quantity">-</button>
            <input type="text" class="qty-input" value="${item.quantity}" readonly aria-label="Quantity"/>
            <button class="qty-btn" onclick="Cart.updateQty('${item.id}', ${item.quantity + 1}); initCart();" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="cart-item-total">${formatINR(item.price * item.quantity)}</div>
        <button class="cart-remove-btn" onclick="Cart.removeItem('${item.id}'); initCart();" title="Remove item" aria-label="Remove item">&times;</button>
      </div>
    `).join('');

    const subtotalEl = document.getElementById('cart-subtotal-val');
    if (subtotalEl) subtotalEl.textContent = formatINR(t.subtotal);

    const taxEl = document.getElementById('cart-tax-val');
    if (taxEl) taxEl.textContent = formatINR(t.tax);

    const shipEl = document.getElementById('cart-shipping-val');
    if (shipEl) shipEl.textContent = t.shipping === 0 ? 'FREE' : formatINR(t.shipping);

    const totalEl = document.getElementById('cart-final-total-val');
    if (totalEl) totalEl.textContent = formatINR(t.total);

    // Discount Row
    const discRow = document.getElementById('cart-discount-row');
    if (discRow) {
      discRow.style.display = t.discount > 0 ? 'flex' : 'none';
      document.getElementById('cart-discount-val').textContent = `-${formatINR(t.discount)}`;
      document.getElementById('cart-discount-label').textContent = `Discount (${t.promoCode})`;
    }

    // Free Shipping Meter
    const fill = document.getElementById('free-shipping-progress-fill');
    const msg = document.getElementById('free-shipping-text-msg');
    if (fill && msg) {
      const pct = Math.min(100, (t.subtotal / FREE_SHIPPING_THRESHOLD) * 100);
      fill.style.width = `${pct}%`;
      msg.innerHTML = t.shipping === 0 
        ? '<span style="color:#16a34a; font-weight:600;">✓ You unlocked Free Express Shipping!</span>' 
        : `Add <strong>${formatINR(t.remainingFree)}</strong> more for <strong>Free Shipping</strong>`;
    }

    // Applied Promo Badge
    const promoWrap = document.getElementById('applied-promo-wrap');
    if (promoWrap) {
      promoWrap.innerHTML = t.promoCode 
        ? `<div class="applied-promo-badge"><span>Coupon: <strong>${t.promoCode}</strong></span><button onclick="Cart.removePromo(); initCart();" class="applied-promo-remove" title="Remove coupon">&times;</button></div>` 
        : '';
    }
  };

  document.getElementById('cart-promo-apply-btn')?.addEventListener('click', () => {
    const input = document.getElementById('cart-promo-input');
    if (input?.value) {
      Cart.applyPromo(input.value);
      input.value = '';
      render();
    }
  });

  render();
}

// 5. Checkout Page Controller
function initCheckout() {
  const container = document.getElementById('checkout-page-container');
  if (!container) return;

  const items = Cart.getItems();
  if (!items.length) {
    location.href = 'cart.html';
    return;
  }
  const t = Cart.getTotals();

  // Summary Sidebar
  const checkList = document.getElementById('checkout-items-list');
  if (checkList) {
    checkList.innerHTML = items.map(i => `
      <div class="checkout-preview-item">
        <img src="${i.image}" class="checkout-preview-img" alt="${i.name}"/>
        <div class="checkout-preview-meta" style="flex:1;">
          <h4>${i.name}</h4>
          <span>IND ${i.size} &bull; ${i.color} &bull; Qty: ${i.quantity}</span>
        </div>
        <div style="font-weight:600;">${formatINR(i.price * i.quantity)}</div>
      </div>
    `).join('');
  }

  const subtotalEl = document.getElementById('checkout-subtotal-val');
  if (subtotalEl) subtotalEl.textContent = formatINR(t.subtotal);

  const taxEl = document.getElementById('checkout-tax-val');
  if (taxEl) taxEl.textContent = formatINR(t.tax);

  const shipEl = document.getElementById('checkout-shipping-val');
  if (shipEl) shipEl.textContent = t.shipping === 0 ? 'FREE' : formatINR(t.shipping);

  const totalEl = document.getElementById('checkout-final-total-val');
  if (totalEl) totalEl.textContent = formatINR(t.total);

  const discRow = document.getElementById('checkout-discount-row');
  if (discRow && t.discount > 0) {
    discRow.style.display = 'flex';
    document.getElementById('checkout-discount-val').textContent = `-${formatINR(t.discount)}`;
    document.getElementById('checkout-discount-label').textContent = `Discount (${t.promoCode})`;
  }

  // Step switching & validation
  const toPayBtn = document.getElementById('to-payment-step-btn');
  const backShipBtn = document.getElementById('back-to-shipping-btn');
  const placeOrderBtn = document.getElementById('place-order-btn');

  toPayBtn?.addEventListener('click', () => {
    const req = ['ship-fname', 'ship-lname', 'ship-email', 'ship-address', 'ship-city', 'ship-zip'];
    let valid = true;
    req.forEach(id => {
      const el = document.getElementById(id);
      const err = !el || !el.value.trim();
      el?.closest('.form-group')?.classList.toggle('has-error', err);
      if (err) valid = false;
    });
    if (valid) {
      document.querySelector('[data-step-section="1"]').style.display = 'none';
      document.querySelector('[data-step-section="2"]').style.display = 'block';
      document.querySelector('[data-step="1"]').classList.add('completed');
      document.querySelector('[data-step="2"]').classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  backShipBtn?.addEventListener('click', () => {
    document.querySelector('[data-step-section="1"]').style.display = 'block';
    document.querySelector('[data-step-section="2"]').style.display = 'none';
    document.querySelector('[data-step="2"]').classList.remove('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Credit Card Formatting
  document.getElementById('pay-card-num')?.addEventListener('input', e => {
    e.target.value = e.target.value.replace(/\D/g, '').substring(0, 16).replace(/(.{4})/g, '$1 ').trim();
  });
  document.getElementById('pay-card-expiry')?.addEventListener('input', e => {
    let v = e.target.value.replace(/\D/g, '').substring(0, 4);
    if (v.length >= 2) v = `${v.substring(0, 2)}/${v.substring(2)}`;
    e.target.value = v;
  });

  placeOrderBtn?.addEventListener('click', () => {
    const req = ['pay-card-name', 'pay-card-num', 'pay-card-expiry', 'pay-card-cvv'];
    let valid = true;
    req.forEach(id => {
      const el = document.getElementById(id);
      const err = !el || !el.value.trim();
      el?.closest('.form-group')?.classList.toggle('has-error', err);
      if (err) valid = false;
    });
    if (valid) {
      const orderId = `AUR-${Math.floor(100000 + Math.random() * 900000)}`;
      document.getElementById('confirmed-order-id').textContent = orderId;
      document.getElementById('confirmed-order-email').textContent = document.getElementById('ship-email')?.value || 'customer@example.com';
      document.getElementById('confirmed-order-total').textContent = formatINR(t.total);
      Cart.clear();
      document.getElementById('order-confirmation-modal')?.classList.add('active');
    }
  });
}

// Master DOM Init
document.addEventListener('DOMContentLoaded', () => {
  initGlobal();
  initHome();
  initShop();
  initPDP();
  initCart();
  initCheckout();
});
