export interface ProductVariant {
  id: string;
  name: string; // e.g. "500g", "1kg", "5kg"
  price: number;
}

export interface Product {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  rating: number;
  image: string;
  description: string;
  basePrice: number;
  maxPrice?: number;
  hasVariants: boolean;
  variants?: ProductVariant[];
  unit?: string; // e.g., "kg", "pcs", "ltr"
}

export const products: Product[] = [
  // Vegetables & Fruits
  {
    id: "fresh-atta-flour",
    title: "Fresh Atta Flour",
    category: "Vegetables & Fruits",
    subcategory: "Vegetables",
    rating: 5,
    image: "https://ecomart.borbila.net/wp-content/uploads/2026/05/ecomart-fresh-atta-flour.png",
    description: "Premium quality whole wheat flour, rich in dietary fiber and essential nutrients. Perfect for making soft, healthy rotis, parathas, and baked items.",
    basePrice: 70,
    maxPrice: 310,
    hasVariants: true,
    variants: [
      { id: "v1", name: "500g", price: 70 },
      { id: "v2", name: "1kg", price: 130 },
      { id: "v3", name: "2kg", price: 250 },
      { id: "v4", name: "5kg", price: 310 }
    ],
    unit: "kg"
  },
  {
    id: "organic-red-lentil",
    title: "Organic Red Lentil (Masoor Dal)",
    category: "Vegetables & Fruits",
    subcategory: "Vegetables",
    rating: 4.5,
    image: "https://ecomart.borbila.net/wp-content/uploads/2026/05/ecomart-organic-red-lentil.png",
    description: "100% organic, hand-picked red lentils (Masoor Dal). Easy to cook, high in protein, iron, and fiber, sourced directly from local organic farms.",
    basePrice: 90,
    maxPrice: 320,
    hasVariants: true,
    variants: [
      { id: "dal1", name: "500g", price: 90 },
      { id: "dal2", name: "1kg", price: 170 },
      { id: "dal3", name: "2kg", price: 320 }
    ],
    unit: "kg"
  },
  {
    id: "fresh-potato",
    title: "Fresh Organic Potato (আলু)",
    category: "Vegetables & Fruits",
    subcategory: "Vegetables",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500&auto=format&fit=crop&q=60",
    description: "Freshly harvested organic potatoes. Excellent texture and earthy flavor, perfect for curries, baking, frying, or boiling.",
    basePrice: 45,
    hasVariants: false,
    unit: "kg"
  },
  {
    id: "fresh-tomato",
    title: "Red Cherry Tomato",
    category: "Vegetables & Fruits",
    subcategory: "Vegetables",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1595855759920-86582396756a?w=500&auto=format&fit=crop&q=60",
    description: "Juicy and vibrant red tomatoes, hand-selected at peak ripeness. Perfect for fresh salads, sauces, and cooking.",
    basePrice: 60,
    hasVariants: false,
    unit: "kg"
  },
  {
    id: "organic-dates-maryum",
    title: "Premium Maryum Dates",
    category: "Vegetables & Fruits",
    subcategory: "Organic dates",
    rating: 5,
    image: "https://images.unsplash.com/photo-1569870499705-504209102861?w=500&auto=format&fit=crop&q=60",
    description: "Naturally sweet and chewy Maryum dates imported from Saudi Arabia. Packed with natural sugars, fiber, and potassium.",
    basePrice: 450,
    maxPrice: 850,
    hasVariants: true,
    variants: [
      { id: "d1", name: "250g", price: 450 },
      { id: "d2", name: "500g", price: 850 }
    ],
    unit: "kg"
  },

  // Vegan Meat
  {
    id: "date-molasses-khejur",
    title: "Pure Khejur Gur (Date Molasses)",
    category: "Vegan Meat",
    subcategory: "Date molasses",
    rating: 5,
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=500&auto=format&fit=crop&q=60",
    description: "Traditional Bengali date palm molasses (Khejur Gur), processed naturally without chemical additives. Perfect for making winter cakes and sweet dishes.",
    basePrice: 220,
    maxPrice: 420,
    hasVariants: true,
    variants: [
      { id: "g1", name: "500g", price: 220 },
      { id: "g2", name: "1kg", price: 420 }
    ],
    unit: "kg"
  },
  {
    id: "organic-mustard-oil",
    title: "Wood-Pressed Mustard Oil (সরিষার তেল)",
    category: "Vegan Meat",
    subcategory: "Ghee and Oil",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&auto=format&fit=crop&q=60",
    description: "Naturally extracted, cold-pressed mustard oil using traditional wooden expeller (Kani). Strong aroma and rich in omega-3 fatty acids.",
    basePrice: 190,
    maxPrice: 900,
    hasVariants: true,
    variants: [
      { id: "o1", name: "500ml", price: 190 },
      { id: "o2", name: "1L", price: 360 },
      { id: "o3", name: "5L", price: 900 }
    ],
    unit: "ltr"
  },
  {
    id: "premium-cow-ghee",
    title: "Pure Cow Ghee (গাওয়া ঘি)",
    category: "Vegan Meat",
    subcategory: "Ghee and Oil",
    rating: 5,
    image: "https://images.unsplash.com/photo-1589733901241-5e55cd297b74?w=500&auto=format&fit=crop&q=60",
    description: "Aromatic and granular cow ghee made from pure milk fat cream. Brings the rich traditional flavor to your daily rice, kacchi, or sweets.",
    basePrice: 650,
    maxPrice: 2400,
    hasVariants: true,
    variants: [
      { id: "gh1", name: "250g", price: 650 },
      { id: "gh2", name: "500g", price: 1250 },
      { id: "gh3", name: "1kg", price: 2400 }
    ],
    unit: "kg"
  },
  {
    id: "raw-honey-sundarban",
    title: "Sundarban Wild Raw Honey",
    category: "Vegan Meat",
    subcategory: "Honey",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&auto=format&fit=crop&q=60",
    description: "Unfiltered, unprocessed organic wild honey collected from the deep forests of the Sundarbans. Rich taste and high medicinal values.",
    basePrice: 400,
    maxPrice: 750,
    hasVariants: true,
    variants: [
      { id: "h1", name: "500g", price: 400 },
      { id: "h2", name: "1kg", price: 750 }
    ],
    unit: "kg"
  },

  // Beverages
  {
    id: "mango-juice-natural",
    title: "Organic Alphonso Mango Juice",
    category: "Beverages",
    subcategory: "Juices",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=500&auto=format&fit=crop&q=60",
    description: "100% natural Alphonso mango puree mixed with natural spring water and honey. No artificial preservatives or coloring added.",
    basePrice: 120,
    hasVariants: false,
    unit: "pcs"
  },
  {
    id: "premium-darjeeling-tea",
    title: "Darjeeling First Flush Black Tea",
    category: "Beverages",
    subcategory: "Tea",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=60",
    description: "Exquisite loose black tea leaves sourced from premium tea gardens of Darjeeling. Offers a floral aroma and light, crisp flavor.",
    basePrice: 350,
    hasVariants: false,
    unit: "pcs"
  },

  // Bakery
  {
    id: "multigrain-brown-bread",
    title: "Healthy Multigrain Brown Bread",
    category: "Bakery",
    subcategory: "Bread",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=60",
    description: "Freshly baked healthy brown bread loaded with oats, flaxseeds, sunflower seeds, and whole wheat fibers.",
    basePrice: 95,
    hasVariants: false,
    unit: "pcs"
  },
  {
    id: "oatmeal-chocolate-cookies",
    title: "Oatmeal Chocolate Chip Cookies",
    category: "Bakery",
    subcategory: "Cookies",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=60",
    description: "Crispy and chewy cookies made with organic rolled oats and premium dark chocolate chips. A perfect guilt-free snack.",
    basePrice: 150,
    hasVariants: false,
    unit: "pcs"
  },

  // SeaFood
  {
    id: "fresh-hilsha-fish",
    title: "Padma River Hilsha Fish (ইলিশ)",
    category: "SeaFood",
    subcategory: "Fish",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=500&auto=format&fit=crop&q=60",
    description: "Super fresh and high-quality Hilsha fish caught directly from the Padma River. Extremely rich in fat and legendary taste.",
    basePrice: 1100,
    maxPrice: 1950,
    hasVariants: true,
    variants: [
      { id: "f1", name: "800g - 900g", price: 1100 },
      { id: "f2", name: "1kg - 1.2kg", price: 1550 },
      { id: "f3", name: "1.4kg - 1.5kg", price: 1950 }
    ],
    unit: "pcs"
  },
  {
    id: "freshwater-prawns",
    title: "Large Freshwater Prawns (গলদা চিংড়ি)",
    category: "SeaFood",
    subcategory: "Prawns",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4520b?w=500&auto=format&fit=crop&q=60",
    description: "Premium large freshwater prawns, cleaned and frozen. Perfect for making traditional Malaikari or grilling.",
    basePrice: 480,
    maxPrice: 900,
    hasVariants: true,
    variants: [
      { id: "p1", name: "500g", price: 480 },
      { id: "p2", name: "1kg", price: 900 }
    ],
    unit: "kg"
  },

  // Dairy
  {
    id: "fresh-pasteurized-milk",
    title: "Fresh Cow Milk (তরল দুধ)",
    category: "Dairy",
    subcategory: "Milk",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&auto=format&fit=crop&q=60",
    description: "Pure, fresh pasteurized cow milk sourced daily from local organic dairy farms. 100% chemical-free and nutritious.",
    basePrice: 90,
    hasVariants: false,
    unit: "ltr"
  },
  {
    id: "sweet-yogurt-doi",
    title: "Traditional Bogura Sweet Yogurt (দই)",
    category: "Dairy",
    subcategory: "Yogurt",
    rating: 5,
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&auto=format&fit=crop&q=60",
    description: "Authentic Sweet Doi in clay pot, prepared according to traditional Bogura recipes. Deliciously thick and creamy.",
    basePrice: 160,
    maxPrice: 300,
    hasVariants: true,
    variants: [
      { id: "y1", name: "500g", price: 160 },
      { id: "y2", name: "1kg", price: 300 }
    ],
    unit: "pcs"
  }
];
