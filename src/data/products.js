export const CURRENCIES = [
  { code: 'ALL', symbol: 'L', label: 'ALL L (Albania)', rate: 98 },
  { code: 'EUR', symbol: '€', label: 'EUR € (Europe)', rate: 1 },
  { code: 'USD', symbol: '$', label: 'USD $ (International)', rate: 1.08 },
];

export const CATEGORY_KEYS = [
  'all',
  'outerwear',
  'handbags',
  'gym',
  'swimwear',
  'baby',
  'home',
  'gifts',
  'sale',
];

export const CATEGORY_LABELS = {
  en: {
    all: 'All',
    outerwear: "Women's Outerwear",
    handbags: 'Handbags & Accessories',
    gym: 'Activewear & Gym',
    swimwear: 'Swimwear',
    baby: 'Baby & Infant',
    home: 'Home & Rugs',
    gifts: 'Seasonal & Gifts',
    sale: 'Featured Offers',
  },
  sq: {
    all: 'Të gjitha',
    outerwear: 'Veshje & Pallto',
    handbags: 'Çanta & Aksesorë',
    gym: 'Veshje Sportive (Gym)',
    swimwear: 'Rroba Banje',
    baby: 'Veshje për Bebe',
    home: 'Tapeta & Shtëpi',
    gifts: 'Sezonale & Dhurata',
    sale: 'Oferta',
  },
};

export const PRODUCTS = [
  {
    id: 'quilted-navy-satchel',
    slug: 'quilted-navy-satchel',
    categoryKey: 'handbags',
    name: { en: 'Quilted Navy Satchel', sq: 'Çantë Blu me Kuadrate' },
    category: { en: 'Handbags & Accessories', sq: 'Çanta & Aksesorë' },
    priceEUR: 48.0,
    onSale: true,
    isNewArrival: true,
    isBestSeller: true,
    image: 'https://framerusercontent.com/images/a4ycmwuf5pwfqFrj3YLLQlz0.png',
    hoverImage: 'https://framerusercontent.com/images/5oLZqcyDlwLAzA27AeEOTwoI0.png',
    gallery: [
      'https://framerusercontent.com/images/a4ycmwuf5pwfqFrj3YLLQlz0.png',
      'https://framerusercontent.com/images/5oLZqcyDlwLAzA27AeEOTwoI0.png',
      'https://framerusercontent.com/images/pOYVHFg7lRtFNR3gaXTneBvCQ.png',
    ],
    tagline: {
      en: '48h Delivery in Albania | Cash or Bank Transfer',
      sq: 'Dërgesë 48h në Shqipëri | Cash ose Transfertë',
    },
    description: {
      en: 'Quilted navy blue satchel with warm tan strap accents and gold-tone decorative charm hardware. Structured for everyday wear in Tirana.',
      sq: 'Çantë blu e qepur me kuadrate, me rrip ngjyrë bezhë dhe detaje metalike ngjyrë ari. Praktike dhe elegante për çdo ditë.',
    },
    details: {
      en: [
        'Available at Rruga Hoxha Tahsim, Tirana',
        'Order via @barbara_firenze DM or 067 605 3852',
        '48-hour nationwide delivery in Albania',
        'Cash on Delivery / In-Store & Bank Transfer',
      ],
      sq: [
        'Gjendet në dyqan: Rruga Hoxha Tahsim, Tiranë',
        'Porosit në @barbara_firenze ose 067 605 3852',
        'Dërgesë brenda 48 orësh në të gjithë Shqipërinë',
        'Pagesa: Cash në dorëzim / në dyqan & Transfertë',
      ],
    },
  },
  {
    id: 'plaid-winter-coat',
    slug: 'plaid-winter-coat',
    categoryKey: 'outerwear',
    name: { en: 'Plaid Wool Winter Coat', sq: 'Pallto Dimërore me Kuadrate' },
    category: { en: "Women's Outerwear", sq: 'Veshje & Pallto' },
    priceEUR: 75.0,
    onSale: true,
    isNewArrival: true,
    isBestSeller: false,
    image: 'https://framerusercontent.com/images/aY58xDCnsn6eE2IolQIsocd3FKM.png?width=1852&height=2726',
    hoverImage: 'https://framerusercontent.com/images/MhV85EbuLpU7YHlodZ7fu6p8I.png?width=1000&height=1573',
    gallery: [
      'https://framerusercontent.com/images/aY58xDCnsn6eE2IolQIsocd3FKM.png?width=1852&height=2726',
      'https://framerusercontent.com/images/MhV85EbuLpU7YHlodZ7fu6p8I.png?width=1000&height=1573',
    ],
    tagline: {
      en: 'Tailored Winter Coat | Rruga Hoxha Tahsim',
      sq: 'Pallto Dimërore | Rruga Hoxha Tahsim',
    },
    description: {
      en: 'Tailored green-and-black plaid wool-style coat designed to layer effortlessly over black turtlenecks and wide-leg trousers.',
      sq: 'Pallto dimërore me kuadrate jeshile dhe të zeza, ideale për t’u kombinuar me golf të zi dhe pantallona të gjera.',
    },
    details: {
      en: [
        'Part of our Women’s Outerwear & Apparel collection',
        'Confirm your size via Instagram DM or WhatsApp',
        '48-hour delivery across Albania',
        'Cash or Bank Transfer accepted',
      ],
      sq: [
        'Pjesë e koleksionit Veshje & Pallto për Femra',
        'Konfirmoni masën në Instagram DM ose WhatsApp',
        'Dërgesë brenda 48 orësh në Shqipëri',
        'Pagesa me Cash ose Transfertë Bankare',
      ],
    },
  },
  {
    id: 'structured-black-handbag',
    slug: 'structured-black-handbag',
    categoryKey: 'handbags',
    name: { en: 'Structured Black Handbag', sq: 'Çantë e Zezë e Strukturuar' },
    category: { en: 'Handbags & Accessories', sq: 'Çanta & Aksesorë' },
    priceEUR: 42.0,
    onSale: false,
    isNewArrival: true,
    isBestSeller: true,
    image: 'https://framerusercontent.com/images/dyQZM7aqqumMGTM7EH29KYdaWb4.png',
    hoverImage: 'https://framerusercontent.com/images/2RqKqL10ELBtYEg9myzl5fF3p7g.png',
    gallery: [
      'https://framerusercontent.com/images/dyQZM7aqqumMGTM7EH29KYdaWb4.png',
      'https://framerusercontent.com/images/2RqKqL10ELBtYEg9myzl5fF3p7g.png',
    ],
    tagline: {
      en: 'Everyday Silhouette | 48h Albania Delivery',
      sq: 'Stil i Përditshëm | Dërgesë 48h në Shqipëri',
    },
    description: {
      en: 'Clean structured black handbag with polished hardware and reinforced top handle. Versatile for office days and evening outings.',
      sq: 'Çantë e zezë e strukturuar me detaje metalike dhe dorezë të fortë. Perfekte për punë dhe mbrëmje.',
    },
    details: {
      en: [
        'Photographed from front, side, and hardware angles',
        'In-stock at Rruga Hoxha Tahsim, Tirana',
        '48-hour nationwide delivery',
        'Pagesa: Cash / Transfertë',
      ],
      sq: [
        'E disponueshme në dyqan në Rrugën Hoxha Tahsim',
        'Dërgesë brenda 48 orësh në Shqipëri',
        'Pagesa: Cash / Transfertë',
      ],
    },
  },
  {
    id: 'ankle-boots-gold-set',
    slug: 'ankle-boots-gold-set',
    categoryKey: 'handbags',
    name: { en: 'Classic Heel & Accessory Set', sq: 'Çizme & Aksesorë Klasikë' },
    category: { en: 'Handbags & Accessories', sq: 'Çanta & Aksesorë' },
    priceEUR: 55.0,
    onSale: false,
    isNewArrival: true,
    isBestSeller: false,
    image: 'https://framerusercontent.com/images/nXXeBbgE350Ik7ep2beiXgME.png',
    hoverImage: 'https://framerusercontent.com/images/6ywn08deyZdolv3IxvlZjnL54Sc.png',
    gallery: [
      'https://framerusercontent.com/images/nXXeBbgE350Ik7ep2beiXgME.png',
      'https://framerusercontent.com/images/6ywn08deyZdolv3IxvlZjnL54Sc.png',
    ],
    tagline: {
      en: 'Aksesore · Coordinated Outfit Pairing',
      sq: 'Aksesorë · Kombinim i Koordinuar',
    },
    description: {
      en: 'Paired fashion essentials — sleek ankle boots, sunglasses, and gold hoop accents to complete your seasonal look.',
      sq: 'Kombinim aksesorësh — çizme të shkurtra, syze dielli dhe vathë rrethorë ngjyrë ari për çdo veshje.',
    },
    details: {
      en: [
        'Available in multiple sizes — message to confirm',
        'Direct ordering on Instagram & WhatsApp',
        '48-hour delivery across Albania',
      ],
      sq: [
        'Disponohet në disa masa — shkruani për konfirmim',
        'Porosi direkte në Instagram & WhatsApp',
        'Dërgesë 48 orë në Shqipëri',
      ],
    },
  },
  {
    id: 'gym-athletic-set',
    slug: 'gym-athletic-set',
    categoryKey: 'gym',
    name: { en: 'Sculpt Gym Set', sq: 'Komplet Sportiv Gym' },
    category: { en: 'Activewear & Gym', sq: 'Veshje Sportive (Gym)' },
    priceEUR: 34.0,
    onSale: false,
    isNewArrival: true,
    isBestSeller: false,
    image: 'https://framerusercontent.com/images/A7z9jPzeTP07Som4XKITsHDNY.png',
    hoverImage: 'https://framerusercontent.com/images/ASG3At85KTzgu00k6gi2hkiT1e0.png',
    gallery: [
      'https://framerusercontent.com/images/A7z9jPzeTP07Som4XKITsHDNY.png',
      'https://framerusercontent.com/images/ASG3At85KTzgu00k6gi2hkiT1e0.png',
    ],
    tagline: {
      en: 'Story Highlight "Gym" | Breathable Stretch',
      sq: 'Koleksioni "Gym" | Material Elastik',
    },
    description: {
      en: 'Matching athletic sports bra and high-waist patterned leggings designed for fitness, pilates, and active everyday comfort.',
      sq: 'Komplet sportiv me bust dhe streçe me bel të lartë, i përshtatshëm për palestër, pilates dhe përdorim të përditshëm.',
    },
    details: {
      en: [
        'Matching top & leggings set',
        'Sizes S, M, L — confirm via 067 605 3852',
        '48-hour delivery across Albania',
      ],
      sq: [
        'Komplet me bust dhe streçe',
        'Masat S, M, L — konfirmo në 067 605 3852',
        'Dërgesë 48 orë në Shqipëri',
      ],
    },
  },
  {
    id: 'leopard-swimwear',
    slug: 'leopard-swimwear',
    categoryKey: 'swimwear',
    name: { en: 'Leopard Two-Piece Swimwear', sq: 'Rroba Banje Leopard' },
    category: { en: 'Swimwear', sq: 'Rroba Banje' },
    priceEUR: 29.0,
    onSale: false,
    isNewArrival: true,
    isBestSeller: false,
    image: 'https://framerusercontent.com/images/lpotT6J6ghrQiGLhCt2ecTbw4.png',
    hoverImage: 'https://framerusercontent.com/images/IGCHpxAisFLhbJqBT8CLY5P5R0.png',
    gallery: [
      'https://framerusercontent.com/images/lpotT6J6ghrQiGLhCt2ecTbw4.png',
      'https://framerusercontent.com/images/IGCHpxAisFLhbJqBT8CLY5P5R0.png',
    ],
    tagline: {
      en: 'Story Highlight "Rroba banje" | Summer Ready',
      sq: 'Koleksioni "Rroba banje" | Sezoni Veror',
    },
    description: {
      en: 'Two-piece leopard-print bikini set with flattering ties and quick-dry fabric for coastal escapes.',
      sq: 'Rroba banje dy-pjesëshe me print leopardi dhe tharje të shpejtë, perfekte për plazh.',
    },
    details: {
      en: [
        'Two-piece bikini set',
        'Fast 48-hour delivery across Albania',
        'Cash on delivery or bank transfer',
      ],
      sq: [
        'Komplet bikini dy-pjesësh',
        'Dërgesë brenda 48 orësh në Shqipëri',
        'Pagesa Cash ose Transfertë',
      ],
    },
  },
  {
    id: 'pastel-baby-set',
    slug: 'pastel-baby-set',
    categoryKey: 'baby',
    name: { en: 'Soft Pastel Baby Set', sq: 'Komplet Bebe Pastel' },
    category: { en: 'Baby & Infant', sq: 'Veshje për Bebe' },
    priceEUR: 24.0,
    onSale: false,
    isNewArrival: true,
    isBestSeller: true,
    image: 'https://framerusercontent.com/images/X9nPmfArHkI5gyf4cZVIByEmF8I.png',
    hoverImage: 'https://framerusercontent.com/images/W72fhCDw3dL34gEVXHOTDKn92zE.png',
    gallery: [
      'https://framerusercontent.com/images/X9nPmfArHkI5gyf4cZVIByEmF8I.png',
      'https://framerusercontent.com/images/W72fhCDw3dL34gEVXHOTDKn92zE.png',
    ],
    tagline: {
      en: 'Story Highlight "baby" | Gentle Cotton',
      sq: 'Koleksioni "baby" | Pambuk i Butë',
    },
    description: {
      en: 'Soft pastel pink and white infant romper and onesie set crafted for newborn comfort and thoughtful gifting.',
      sq: 'Komplet i butë për bebe në ngjyra pastel rozë dhe të bardhë, ideal për rehati dhe dhurata.',
    },
    details: {
      en: [
        'Gentle infant cotton blend',
        'Ideal for baby gifts',
        '48-hour delivery across Albania',
      ],
      sq: [
        'Pambuk i butë për lëkurën e bebes',
        'Ideale për dhuratë',
        'Dërgesë 48 orë në Shqipëri',
      ],
    },
  },
  {
    id: 'woven-area-rug',
    slug: 'woven-area-rug',
    categoryKey: 'home',
    name: { en: 'Decorative Woven Area Rug', sq: 'Tapet Dekorativ i Endur' },
    category: { en: 'Home & Rugs', sq: 'Tapeta & Shtëpi' },
    priceEUR: 68.0,
    onSale: false,
    isNewArrival: true,
    isBestSeller: false,
    image: 'https://framerusercontent.com/images/yYxUZ0vGUtgWuFddeKr0eZHpE.png',
    hoverImage: 'https://framerusercontent.com/images/kg9nnK2qgxa5cKlJAoNXrIX4Hx0.png',
    gallery: [
      'https://framerusercontent.com/images/yYxUZ0vGUtgWuFddeKr0eZHpE.png',
      'https://framerusercontent.com/images/kg9nnK2qgxa5cKlJAoNXrIX4Hx0.png',
    ],
    tagline: {
      en: 'Highlight "Tapeta &..." | Tirana Home Goods',
      sq: 'Koleksioni "Tapeta &..." | Produkte për Shtëpi',
    },
    description: {
      en: 'Traditional and decorative patterned woven area rug designed to anchor living rooms and bedrooms with lasting warmth.',
      sq: 'Tapet i endur me motive tradicionale dhe dekorative, i krijuar për t’i dhënë ngrohtësi dhomës së ndenjes ose gjumit.',
    },
    details: {
      en: [
        'Multiple dimensions available in-store',
        'Nationwide 48-hour courier delivery',
        'Call 069 988 9209 for room sizing',
      ],
      sq: [
        'Përmasa të ndryshme në dyqan',
        'Dërgesë 48 orë në të gjithë Shqipërinë',
        'Telefono 069 988 9209 për përmasat',
      ],
    },
  },
  {
    id: 'fleece-throw-blanket',
    slug: 'fleece-throw-blanket',
    categoryKey: 'home',
    name: { en: 'Soft Fleece Throw Blanket', sq: 'Batanije e Butë Shtëpie' },
    category: { en: 'Home & Rugs', sq: 'Tapeta & Shtëpi' },
    priceEUR: 26.0,
    onSale: false,
    isNewArrival: true,
    isBestSeller: false,
    image: 'https://framerusercontent.com/images/V1G2BYwO0VFZ2XVqvJE7GDKR0n8.png',
    hoverImage: 'https://framerusercontent.com/images/KMapRj0tEWG9zvvtKwrLTyoqXK0.png',
    gallery: [
      'https://framerusercontent.com/images/V1G2BYwO0VFZ2XVqvJE7GDKR0n8.png',
      'https://framerusercontent.com/images/KMapRj0tEWG9zvvtKwrLTyoqXK0.png',
    ],
    tagline: {
      en: 'Produkte për Shtëpi | Cozy Textures',
      sq: 'Produkte për Shtëpi | Teksturë e Ngrohtë',
    },
    description: {
      en: 'Plush patterned fleece throw blanket ideal for sofas, guest rooms, and winter evenings at home.',
      sq: 'Batanije e butë dhe e ngrohtë me motive, ideale për divanin dhe netët e dimrit.',
    },
    details: {
      en: [
        'Soft easy-care fleece',
        '48-hour delivery in Albania',
        'Cash or Bank Transfer',
      ],
      sq: [
        'Material i butë dhe i lehtë për larje',
        'Dërgesë 48 orë në Shqipëri',
        'Pagesa Cash ose Transfertë',
      ],
    },
  },
  {
    id: 'holiday-felt-tote',
    slug: 'holiday-felt-tote',
    categoryKey: 'gifts',
    inStock: false,
    name: { en: 'Holiday Felt Tote Bag', sq: 'Çantë Festash Felt' },
    category: { en: 'Seasonal & Gifts', sq: 'Sezonale & Dhurata' },
    priceEUR: 18.0,
    onSale: false,
    isNewArrival: true,
    isBestSeller: false,
    image: 'https://framerusercontent.com/images/F0CtQaNgntvGvDWep7hMcGuGzcE.png',
    hoverImage: 'https://framerusercontent.com/images/wm0i3XoZQtP6P5QCRksBlqzB4w.png',
    gallery: [
      'https://framerusercontent.com/images/F0CtQaNgntvGvDWep7hMcGuGzcE.png',
      'https://framerusercontent.com/images/wm0i3XoZQtP6P5QCRksBlqzB4w.png',
    ],
    tagline: {
      en: 'Seasonal Gift Merchandise | Limited Edition',
      sq: 'Artikuj Sezonalë & Dhurata | Edicion i Limituar',
    },
    description: {
      en: 'Festive felt tote bag featuring seasonal teddy bear holiday artwork — made for gifting and holiday errands.',
      sq: 'Çantë festive prej felti me motive dimërore dhe festash — ideale për dhurata dhe blerje sezonale.',
    },
    details: {
      en: [
        'Durable structured felt',
        'Great seasonal gift item',
        '48-hour delivery across Albania',
      ],
      sq: [
        'Material felt i fortë dhe i qëndrueshëm',
        'Ideale si dhuratë festive',
        'Dërgesë 48 orë në Shqipëri',
      ],
    },
  },
  {
    id: 'cat-felt-basket',
    slug: 'cat-felt-basket',
    categoryKey: 'gifts',
    inStock: false,
    name: { en: 'Cat-Silhouette Felt Basket', sq: 'Shportë Felt me Siluetë Mace' },
    category: { en: 'Seasonal & Gifts', sq: 'Sezonale & Dhurata' },
    priceEUR: 22.0,
    onSale: false,
    isNewArrival: true,
    isBestSeller: false,
    image: 'https://framerusercontent.com/images/onoLWn1pp3uro5BSBWUsz3Ulc.png',
    hoverImage: 'https://framerusercontent.com/images/nShLRZSLZ3pfwic5EN8lIDavLo4.png',
    gallery: [
      'https://framerusercontent.com/images/onoLWn1pp3uro5BSBWUsz3Ulc.png',
      'https://framerusercontent.com/images/nShLRZSLZ3pfwic5EN8lIDavLo4.png',
    ],
    tagline: {
      en: 'Home Storage & Gift | Tirana Boutique',
      sq: 'Organizim Shtëpie & Dhuratë | Boutique Tiranë',
    },
    description: {
      en: 'Charming grey felt cat-silhouette storage basket for nurseries, living rooms, and playful home organization.',
      sq: 'Shportë organizuese prej felti gri me siluetë maceje, e bukur për dhomën e fëmijëve ose sallonin.',
    },
    details: {
      en: [
        'Soft structured grey felt',
        'Available in-store & online',
        '48-hour delivery in Albania',
      ],
      sq: [
        'Felt i butë i strukturuar në ngjyrë gri',
        'E disponueshme në dyqan dhe online',
        'Dërgesë 48 orë në Shqipëri',
      ],
    },
  },
];

export function formatPrice(priceEUR, currency) {
  const converted = priceEUR * (currency?.rate || 1);
  const symbol = currency?.symbol || 'L';
  if (currency?.code === 'ALL') {
    return `${Math.round(converted).toLocaleString('en-US')} ${symbol}`;
  }
  const formatted = converted.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${symbol}${formatted}`;
}
