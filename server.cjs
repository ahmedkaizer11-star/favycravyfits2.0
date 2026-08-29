var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path2 = __toESM(require("path"), 1);
var import_fs2 = __toESM(require("fs"), 1);
var import_cors = __toESM(require("cors"), 1);
var import_multer = __toESM(require("multer"), 1);
var import_jsonwebtoken = __toESM(require("jsonwebtoken"), 1);
var import_bcryptjs3 = __toESM(require("bcryptjs"), 1);
var import_dotenv = __toESM(require("dotenv"), 1);
var import_vite = require("vite");

// server/db.ts
var import_fs = __toESM(require("fs"), 1);
var import_path = __toESM(require("path"), 1);
var import_bcryptjs = __toESM(require("bcryptjs"), 1);

// server/seedData.ts
var INITIAL_SETTINGS = {
  storeName: "Favy Cravy Fits 2.0",
  tagline: "Wear Distinction | Own the Moment",
  brandStatement: "Modern. Minimal. Magnetic. Contemporary menswear engineered with precision for the modern Bangladeshi man.",
  phone: "01843667400",
  whatsapp: "01843667400",
  email: "support@favycravyfits.com",
  address: "Road 11, Block D, Banani",
  city: "Dhaka",
  country: "Bangladesh",
  bkashNumber: "01843667400",
  nagadNumber: "01843667400",
  enableCod: true,
  freeDeliveryEnabled: true,
  freeDeliveryThreshold: 0,
  // Free Home Delivery across Bangladesh as specified
  standardDeliveryFee: 0,
  dhakaDeliveryFee: 0,
  outsideDhakaDeliveryFee: 0,
  facebookUrl: "https://facebook.com/favycravyfits",
  instagramUrl: "https://instagram.com/favycravyfits",
  currencySymbol: "\u09F3",
  currencyCode: "BDT"
};
var INITIAL_CATEGORIES = [
  {
    id: "cat-1",
    name: "Shirts",
    slug: "shirts",
    description: "Crisp Oxford weaves, linen blends, and structured formal & casual shirts.",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    order: 1,
    featured: true
  },
  {
    id: "cat-2",
    name: "T-Shirts",
    slug: "t-shirts",
    description: "Heavyweight 240+ GSM combed cotton tees with minimalist silhouette.",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
    order: 2,
    featured: true
  },
  {
    id: "cat-3",
    name: "Polo Shirts",
    slug: "polo-shirts",
    description: "Luxury pique knit and Mercerized cotton polos for refined downtime.",
    image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=800&q=80",
    order: 3,
    featured: true
  },
  {
    id: "cat-4",
    name: "Pants",
    slug: "pants",
    description: "Tailored trousers, pleated chinos, and ankle-crop smart casual pants.",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
    order: 4,
    featured: true
  },
  {
    id: "cat-5",
    name: "Jeans",
    slug: "jeans",
    description: "Selvedge denim, tapered fits, and comfortable stretch everyday jeans.",
    image: "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80",
    order: 5,
    featured: true
  },
  {
    id: "cat-6",
    name: "Overshirts",
    slug: "overshirts",
    description: "Heavy twill shackets, corduroy jackets, and modular layering pieces.",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    order: 6,
    featured: true
  },
  {
    id: "cat-7",
    name: "Accessories",
    slug: "accessories",
    description: "Genuine leather belts, minimalist wallets, and essential accents.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    order: 7,
    featured: false
  }
];
var INITIAL_PRODUCTS = [
  {
    id: "prod-1",
    name: "Premium Oxford Full-Sleeve Shirt",
    slug: "premium-oxford-full-sleeve-shirt",
    description: "Crafted from 100% long-staple Egyptian cotton with a durable Oxford basketweave. Tailored with a modern slim-regular taper, button-down collar, and mother-of-pearl buttons. Ideal for office sophistication or evening events in Dhaka.",
    shortDescription: "100% Egyptian cotton Oxford shirt with crisp tailored fit.",
    category: "Shirts",
    categorySlug: "shirts",
    subcategory: "Formal / Casual",
    price: 1890,
    salePrice: 1490,
    discountPercentage: 21,
    sku: "FCF-SH-001",
    stock: 24,
    variants: [
      { size: "S", stock: 4 },
      { size: "M", stock: 8 },
      { size: "L", stock: 6 },
      { size: "XL", stock: 4 },
      { size: "XXL", stock: 2 }
    ],
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    colors: ["Classic White", "Sky Blue", "Charcoal Black", "Sage Green"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    material: "100% Long-Staple Cotton (160 GSM)",
    features: [
      "Wrinkle-resistant luxury Oxford weave",
      "Reinforced gusset stitching for longevity",
      "Concealed collar stay pockets",
      "Machine wash cold, gentle cycle"
    ],
    tags: ["shirt", "oxford", "formal", "office", "casual", "bestseller"],
    featured: true,
    newArrival: true,
    bestSeller: true,
    published: true,
    rating: 4.9,
    reviewCount: 38,
    createdAt: "2026-08-10T10:00:00Z",
    updatedAt: "2026-08-20T12:00:00Z"
  },
  {
    id: "prod-2",
    name: "Heavyweight Minimalist Crew Tee (240 GSM)",
    slug: "heavyweight-minimalist-crew-tee-240-gsm",
    description: "The definitive everyday tee. Cut from heavyweight 240 GSM organic combed cotton with drop-shoulder silhouette, tight ribbed collar that never sags, and zero external branding. Engineered for all-day comfort and masculine structure.",
    shortDescription: "Heavyweight 240 GSM drop-shoulder boxy tee.",
    category: "T-Shirts",
    categorySlug: "t-shirts",
    subcategory: "Streetwear & Basics",
    price: 1190,
    salePrice: 890,
    discountPercentage: 25,
    sku: "FCF-TS-002",
    stock: 45,
    variants: [
      { size: "M", stock: 15 },
      { size: "L", stock: 18 },
      { size: "XL", stock: 8 },
      { size: "XXL", stock: 4 }
    ],
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
    colors: ["Onyx Black", "Off-White", "Olive Moss", "Slate Grey"],
    sizes: ["M", "L", "XL", "XXL"],
    material: "100% Combed Compact Cotton (240 GSM)",
    features: [
      "High-density 1x1 rib knit collar with anti-stretch tape",
      "Pre-shrunk fabric to prevent post-wash shrinkage",
      "Side-seamed construction for structural integrity"
    ],
    tags: ["t-shirt", "oversized", "heavyweight", "streetwear", "basics"],
    featured: true,
    newArrival: true,
    bestSeller: true,
    published: true,
    rating: 4.8,
    reviewCount: 52,
    createdAt: "2026-08-12T09:00:00Z",
    updatedAt: "2026-08-22T14:00:00Z"
  },
  {
    id: "prod-3",
    name: "Mercerized Knit Polo Shirt",
    slug: "mercerized-knit-polo-shirt",
    description: "Elevate your casual wardrobe with our signature Mercerized cotton polo. The specialized double-mercerizing process creates an ultra-smooth handfeel with a subtle sheen, clean open collar, and tailored sleeve cuffs.",
    shortDescription: "Signature Mercerized cotton polo with clean collar design.",
    category: "Polo Shirts",
    categorySlug: "polo-shirts",
    subcategory: "Smart Casual",
    price: 1690,
    salePrice: 1390,
    discountPercentage: 17,
    sku: "FCF-PL-003",
    stock: 19,
    variants: [
      { size: "S", stock: 3 },
      { size: "M", stock: 7 },
      { size: "L", stock: 6 },
      { size: "XL", stock: 3 }
    ],
    images: [
      "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1000&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=800&q=80",
    colors: ["Midnight Navy", "Pure Black", "Burgundy", "Forest Green"],
    sizes: ["S", "M", "L", "XL"],
    material: "100% Double-Mercerized Cotton (210 GSM)",
    features: [
      "Seamless knitted collar that lays flat without curling",
      "Tone-on-tone matte buttons",
      "Breathable, moisture-wicking structure"
    ],
    tags: ["polo", "mercerized", "smart-casual", "luxury"],
    featured: true,
    newArrival: false,
    bestSeller: true,
    published: true,
    rating: 5,
    reviewCount: 29,
    createdAt: "2026-08-05T14:30:00Z",
    updatedAt: "2026-08-18T10:00:00Z"
  },
  {
    id: "prod-4",
    name: "Tailored Ankle-Crop Pleated Trousers",
    slug: "tailored-ankle-crop-pleated-trousers",
    description: "Modern sartorial mastery. Features single reverse pleats, side-adjusters for a belt-free clean waistline, and an effortless tapered leg cropped right above the footwear. Blended with poly-viscose and elastane for crease resistance.",
    shortDescription: "Single-pleat tailored trousers with side adjusters.",
    category: "Pants",
    categorySlug: "pants",
    subcategory: "Formal & Smart Casual",
    price: 2490,
    salePrice: 1990,
    discountPercentage: 20,
    sku: "FCF-PT-004",
    stock: 14,
    variants: [
      { size: "30", stock: 3 },
      { size: "32", stock: 5 },
      { size: "34", stock: 4 },
      { size: "36", stock: 2 }
    ],
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=1000&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
    colors: ["Charcoal Grey", "Deep Navy", "Mocha Brown", "Black"],
    sizes: ["30", "32", "34", "36"],
    material: "68% Poly, 28% Viscose, 4% Spandex (320 GSM)",
    features: [
      "Traditional stainless steel side-tab adjusters",
      "French fly with inner button closure for clean drape",
      "Deep functional slant pockets"
    ],
    tags: ["pants", "trousers", "pleated", "tailored", "smart-casual"],
    featured: true,
    newArrival: true,
    bestSeller: false,
    published: true,
    rating: 4.9,
    reviewCount: 21,
    createdAt: "2026-08-15T11:00:00Z",
    updatedAt: "2026-08-21T16:00:00Z"
  },
  {
    id: "prod-5",
    name: "Raw Indigo Tapered Selvedge Jeans",
    slug: "raw-indigo-tapered-selvedge-jeans",
    description: "Constructed from 13.5 oz authentic shuttle-loom selvedge denim with classic red-line edge. Sanforized raw indigo that breaks in uniquely to your body over time. Custom hardware and durable pocket bags.",
    shortDescription: "13.5 oz authentic selvedge denim with slim-tapered cut.",
    category: "Jeans",
    categorySlug: "jeans",
    subcategory: "Denim",
    price: 2790,
    salePrice: 2290,
    discountPercentage: 18,
    sku: "FCF-JN-005",
    stock: 12,
    variants: [
      { size: "30", stock: 2 },
      { size: "32", stock: 4 },
      { size: "34", stock: 4 },
      { size: "36", stock: 2 }
    ],
    images: [
      "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1000&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80",
    colors: ["Raw Indigo", "Washed Vintage Grey", "Jet Black"],
    sizes: ["30", "32", "34", "36"],
    material: "98% Cotton, 2% Elastane Selvedge Denim (13.5 oz)",
    features: [
      "Signature red-line selvedge visible at cuff",
      "Solid brass zipper fly with heavy-duty donut button",
      "Chain-stitched waistband and leg hems"
    ],
    tags: ["jeans", "selvedge", "denim", "indigo"],
    featured: false,
    newArrival: true,
    bestSeller: true,
    published: true,
    rating: 4.7,
    reviewCount: 31,
    createdAt: "2026-08-08T08:00:00Z",
    updatedAt: "2026-08-19T13:00:00Z"
  },
  {
    id: "prod-6",
    name: "Heavy Cotton Twill Utility Overshirt",
    slug: "heavy-cotton-twill-utility-overshirt",
    description: "The ultimate outerwear-meets-shirt hybrid. Engineered from rugged 340 GSM cotton twill, featuring twin oversized chest flap pockets, reinforced elbow patches, and relaxed layering cut designed to wear over tees or hoodies.",
    shortDescription: "340 GSM heavy twill overshirt with utility chest pockets.",
    category: "Overshirts",
    categorySlug: "overshirts",
    subcategory: "Outerwear & Layering",
    price: 2690,
    salePrice: 2190,
    discountPercentage: 19,
    sku: "FCF-OS-006",
    stock: 16,
    variants: [
      { size: "M", stock: 5 },
      { size: "L", stock: 7 },
      { size: "XL", stock: 4 }
    ],
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1000&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    colors: ["Khaki Tan", "Military Olive", "Washed Black"],
    sizes: ["M", "L", "XL"],
    material: "100% Heavyweight Cotton Twill (340 GSM)",
    features: [
      "Dual bellowed chest pockets with snap closures",
      "Heavy-gauge YKK front zip and button placket",
      "Adjustable barrel cuffs"
    ],
    tags: ["overshirt", "shacket", "jacket", "utility", "layering"],
    featured: true,
    newArrival: true,
    bestSeller: false,
    published: true,
    rating: 4.9,
    reviewCount: 16,
    createdAt: "2026-08-16T15:00:00Z",
    updatedAt: "2026-08-22T11:00:00Z"
  },
  {
    id: "prod-7",
    name: "Textured Waffle Knit Long-Sleeve",
    slug: "textured-waffle-knit-long-sleeve",
    description: "Designed for effortless depth and texture. Rich waffle grid knit with a relaxed crew neck and ribbed cuffs. Provides subtle thermal regulation for indoor air conditioning and breezy Dhaka evenings.",
    shortDescription: "Thermal waffle-weave knit crewneck with rib cuffs.",
    category: "T-Shirts",
    categorySlug: "t-shirts",
    subcategory: "Long Sleeve",
    price: 1390,
    salePrice: 1090,
    discountPercentage: 22,
    sku: "FCF-LS-007",
    stock: 20,
    variants: [
      { size: "S", stock: 4 },
      { size: "M", stock: 8 },
      { size: "L", stock: 5 },
      { size: "XL", stock: 3 }
    ],
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80",
    colors: ["Oatmeal Heather", "Charcoal", "Washed Olive"],
    sizes: ["S", "M", "L", "XL"],
    material: "100% Breathable Cotton Waffle (260 GSM)",
    features: [
      "Geometric micro-waffle texture for luxury drape",
      "Double-stitched hem and durable cuff retention"
    ],
    tags: ["t-shirt", "long-sleeve", "waffle", "textured"],
    featured: false,
    newArrival: true,
    bestSeller: false,
    published: true,
    rating: 4.8,
    reviewCount: 14,
    createdAt: "2026-08-14T10:00:00Z",
    updatedAt: "2026-08-20T08:00:00Z"
  },
  {
    id: "prod-8",
    name: "Relaxed Fit Linen Blend Summer Shirt",
    slug: "relaxed-fit-linen-blend-summer-shirt",
    description: "Ultra-breathable linen and cotton blend designed specifically for the sub-tropical Bangladesh climate. Features a camp Cuban collar, straight hem with side vents, and clean minimalist silhouette.",
    shortDescription: "Airy linen-cotton blend shirt with relaxed Cuban collar.",
    category: "Shirts",
    categorySlug: "shirts",
    subcategory: "Casual / Resort",
    price: 1990,
    salePrice: 1590,
    discountPercentage: 20,
    sku: "FCF-LN-008",
    stock: 18,
    variants: [
      { size: "M", stock: 6 },
      { size: "L", stock: 8 },
      { size: "XL", stock: 4 }
    ],
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    colors: ["Sand Beige", "Natural White", "Dusty Olive"],
    sizes: ["M", "L", "XL"],
    material: "55% French Linen, 45% Organic Cotton (145 GSM)",
    features: [
      "High breathability rating for humid weather",
      "Real coconut shell buttons",
      "Straight hem looks great untucked"
    ],
    tags: ["shirt", "linen", "summer", "cuban-collar", "bestseller"],
    featured: true,
    newArrival: false,
    bestSeller: true,
    published: true,
    rating: 5,
    reviewCount: 44,
    createdAt: "2026-08-01T12:00:00Z",
    updatedAt: "2026-08-15T15:00:00Z"
  }
];

// server/db.ts
var DATA_DIR = import_path.default.join(process.cwd(), "data");
var DB_FILE = import_path.default.join(DATA_DIR, "db.json");
function ensureDataDir() {
  if (!import_fs.default.existsSync(DATA_DIR)) {
    import_fs.default.mkdirSync(DATA_DIR, { recursive: true });
  }
}
var Database = class {
  constructor() {
    ensureDataDir();
    this.data = this.loadOrInit();
  }
  loadOrInit() {
    if (import_fs.default.existsSync(DB_FILE)) {
      try {
        const raw = import_fs.default.readFileSync(DB_FILE, "utf-8");
        const parsed = JSON.parse(raw);
        const productsList = parsed.products || INITIAL_PRODUCTS;
        const sanitizedProducts = productsList.map((p) => {
          const st = Number(p.stock) || 0;
          const szs = p.sizes && p.sizes.length > 0 ? p.sizes : ["M", "L"];
          let vars = p.variants;
          if (!vars || vars.length === 0 || vars.every((v) => v.stock <= 0) && st > 0) {
            const effectiveStock = st > 0 ? st : 10;
            const perSize = Math.max(1, Math.floor(effectiveStock / szs.length));
            const rem = Math.max(0, effectiveStock - perSize * szs.length);
            vars = szs.map((s, idx) => ({
              size: s,
              stock: idx === 0 ? perSize + rem : perSize
            }));
            return {
              ...p,
              stock: effectiveStock,
              sizes: szs,
              variants: vars
            };
          }
          return p;
        });
        return {
          products: sanitizedProducts,
          categories: parsed.categories || INITIAL_CATEGORIES,
          orders: parsed.orders || [],
          customers: parsed.customers || [],
          admins: parsed.admins || this.getDefaultAdmins(),
          settings: parsed.settings || INITIAL_SETTINGS,
          reviews: parsed.reviews || this.getDefaultReviews()
        };
      } catch (err) {
        console.error("Failed to parse db.json, reinitializing from seed", err);
      }
    }
    const initialData = {
      products: INITIAL_PRODUCTS,
      categories: INITIAL_CATEGORIES,
      orders: this.getDefaultSampleOrders(),
      customers: this.getDefaultSampleCustomers(),
      admins: this.getDefaultAdmins(),
      settings: INITIAL_SETTINGS,
      reviews: this.getDefaultReviews()
    };
    this.saveDirect(initialData);
    return initialData;
  }
  getDefaultAdmins() {
    const salt = import_bcryptjs.default.genSaltSync(10);
    const passwordHash = import_bcryptjs.default.hashSync("Protect26", salt);
    return [
      {
        id: "admin-1",
        username: "mrkbd",
        passwordHash,
        name: "Master Admin",
        role: "superadmin",
        mustChangePassword: false
      }
    ];
  }
  getDefaultReviews() {
    return [
      {
        id: "rev-1",
        productId: "prod-1",
        customerName: "Tanvir Ahmed",
        rating: 5,
        comment: "Exceptional Oxford weave quality! The fit across shoulders is sharp and the fabric breathes well in Dhaka heat.",
        verifiedPurchase: true,
        createdAt: "2026-08-18T14:30:00Z"
      },
      {
        id: "rev-2",
        productId: "prod-1",
        customerName: "Shakil Hasan",
        rating: 5,
        comment: "Great color and stitching. Truly feels premium compared to local fast fashion brands.",
        verifiedPurchase: true,
        createdAt: "2026-08-19T09:15:00Z"
      },
      {
        id: "rev-3",
        productId: "prod-2",
        customerName: "Mahmudul Karim",
        rating: 5,
        comment: "The 240 GSM drop shoulder tee is incredible. Does not shrink after washing. Pure minimal aesthetic!",
        verifiedPurchase: true,
        createdAt: "2026-08-20T11:45:00Z"
      },
      {
        id: "rev-4",
        productId: "prod-4",
        customerName: "Rafid Rahman",
        rating: 5,
        comment: "The side adjusters on the trousers are a game changer. Super clean waistband drape without belts.",
        verifiedPurchase: true,
        createdAt: "2026-08-21T16:20:00Z"
      }
    ];
  }
  getDefaultSampleCustomers() {
    return [
      {
        id: "cust-1",
        name: "Siam Chowdhury",
        email: "siam.chowdhury@gmail.com",
        phone: "01711223344",
        address: "House 42, Road 7, Dhanmondi",
        district: "Dhaka",
        thanaArea: "Dhanmondi",
        totalOrders: 2,
        totalSpent: 4880,
        createdAt: "2026-08-10T10:00:00Z"
      },
      {
        id: "cust-2",
        name: "Farhan Kabir",
        email: "farhan.kabir@yahoo.com",
        phone: "01819887766",
        address: "GEC Circle, Nasirabad",
        district: "Chittagong",
        thanaArea: "Khulshi",
        totalOrders: 1,
        totalSpent: 2290,
        createdAt: "2026-08-15T12:30:00Z"
      }
    ];
  }
  getDefaultSampleOrders() {
    return [
      {
        id: "ord-1001",
        orderNumber: "FCF-2026-1001",
        customerName: "Siam Chowdhury",
        phone: "01711223344",
        email: "siam.chowdhury@gmail.com",
        address: "House 42, Road 7, Dhanmondi",
        district: "Dhaka",
        thanaArea: "Dhanmondi",
        postalCode: "1205",
        customerNotes: "Please call before delivery.",
        adminNotes: "Payment verified via bKash statement.",
        items: [
          {
            productId: "prod-1",
            name: "Premium Oxford Full-Sleeve Shirt",
            price: 1490,
            image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
            selectedColor: "Classic White",
            selectedSize: "L",
            quantity: 1,
            sku: "FCF-SH-001",
            total: 1490
          },
          {
            productId: "prod-3",
            name: "Mercerized Knit Polo Shirt",
            price: 1390,
            image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=800&q=80",
            selectedColor: "Midnight Navy",
            selectedSize: "L",
            quantity: 1,
            sku: "FCF-PL-003",
            total: 1390
          }
        ],
        subtotal: 2880,
        deliveryCharge: 0,
        discount: 0,
        total: 2880,
        paymentMethod: "bkash",
        paymentStatus: "verified",
        senderPhone: "01711223344",
        transactionId: "BK7894561230",
        orderStatus: "Confirmed",
        createdAt: "2026-08-21T11:20:00Z",
        updatedAt: "2026-08-21T14:00:00Z"
      },
      {
        id: "ord-1002",
        orderNumber: "FCF-2026-1002",
        customerName: "Farhan Kabir",
        phone: "01819887766",
        email: "farhan.kabir@yahoo.com",
        address: "GEC Circle, Nasirabad",
        district: "Chittagong",
        thanaArea: "Khulshi",
        items: [
          {
            productId: "prod-5",
            name: "Raw Indigo Tapered Selvedge Jeans",
            price: 2290,
            image: "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80",
            selectedColor: "Raw Indigo",
            selectedSize: "32",
            quantity: 1,
            sku: "FCF-JN-005",
            total: 2290
          }
        ],
        subtotal: 2290,
        deliveryCharge: 0,
        discount: 0,
        total: 2290,
        paymentMethod: "cod",
        paymentStatus: "pending",
        orderStatus: "Processing",
        createdAt: "2026-08-22T15:45:00Z",
        updatedAt: "2026-08-22T16:10:00Z"
      }
    ];
  }
  saveDirect(data) {
    try {
      ensureDataDir();
      import_fs.default.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
    } catch (err) {
      console.error("Error saving db.json:", err);
    }
  }
  save() {
    this.saveDirect(this.data);
  }
  // --- PRODUCTS ---
  getProducts(options) {
    let list = [...this.data.products];
    if (options?.publishedOnly !== false) {
      list = list.filter((p) => p.published);
    }
    if (options?.category && options.category !== "all") {
      const catLower = options.category.toLowerCase();
      list = list.filter(
        (p) => p.categorySlug.toLowerCase() === catLower || p.category.toLowerCase() === catLower
      );
    }
    if (options?.search) {
      const q = options.search.toLowerCase().trim();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (options?.featured) {
      list = list.filter((p) => p.featured);
    }
    if (options?.newArrival) {
      list = list.filter((p) => p.newArrival);
    }
    if (options?.bestSeller) {
      list = list.filter((p) => p.bestSeller);
    }
    if (options?.minPrice !== void 0) {
      list = list.filter((p) => (p.salePrice || p.price) >= options.minPrice);
    }
    if (options?.maxPrice !== void 0) {
      list = list.filter((p) => (p.salePrice || p.price) <= options.maxPrice);
    }
    if (options?.size) {
      list = list.filter((p) => p.sizes.includes(options.size));
    }
    if (options?.color) {
      list = list.filter((p) => p.colors.some((c) => c.toLowerCase().includes(options.color.toLowerCase())));
    }
    if (options?.sort) {
      switch (options.sort) {
        case "price-asc":
          list.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
          break;
        case "price-desc":
          list.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
          break;
        case "newest":
          list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          break;
        case "best-seller":
          list.sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0) || b.reviewCount - a.reviewCount);
          break;
        case "featured":
        default:
          list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
          break;
      }
    }
    return list;
  }
  getProductByIdOrSlug(idOrSlug) {
    return this.data.products.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
  }
  createProduct(productData) {
    const slug = (productData.name || "product").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + "-" + Math.floor(100 + Math.random() * 900);
    const price = Number(productData.price) || 0;
    const salePrice = productData.salePrice ? Number(productData.salePrice) : void 0;
    const discountPercentage = salePrice && salePrice < price ? Math.round((price - salePrice) / price * 100) : void 0;
    const stock = Number(productData.stock) || 0;
    const sizes = productData.sizes && productData.sizes.length > 0 ? productData.sizes : ["M", "L"];
    let variants = productData.variants;
    if (!variants || variants.length === 0 || variants.every((v) => v.stock <= 0) && stock > 0) {
      const perSize = Math.max(1, Math.floor(stock / sizes.length));
      const remainder = Math.max(0, stock - perSize * sizes.length);
      variants = sizes.map((s, idx) => ({
        size: s,
        stock: idx === 0 ? perSize + remainder : perSize
      }));
    }
    const sanitizedImages = (productData.images || []).filter((img) => typeof img === "string" && img.trim().length > 3).map((img) => img.trim());
    const finalImages = sanitizedImages.length > 0 ? sanitizedImages : ["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"];
    const newProduct = {
      id: "prod-" + Date.now(),
      name: productData.name || "Untitled Garment",
      slug: productData.slug || slug,
      description: productData.description || "",
      shortDescription: productData.shortDescription || "",
      category: productData.category || "Shirts",
      categorySlug: (productData.category || "shirts").toLowerCase().replace(/\s+/g, "-"),
      subcategory: productData.subcategory || "",
      price,
      salePrice,
      discountPercentage,
      sku: productData.sku || `FCF-${Math.floor(1e3 + Math.random() * 9e3)}`,
      stock,
      variants,
      images: finalImages,
      thumbnail: finalImages[0],
      colors: productData.colors || ["Black", "White"],
      sizes,
      material: productData.material || "100% Premium Cotton",
      features: productData.features || ["Premium finish", "Tailored silhouette", "Machine wash gentle"],
      tags: productData.tags || ["menswear", "favy-cravy"],
      featured: !!productData.featured,
      newArrival: productData.newArrival !== void 0 ? !!productData.newArrival : true,
      bestSeller: !!productData.bestSeller,
      published: productData.published !== void 0 ? !!productData.published : true,
      rating: 5,
      reviewCount: 0,
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.data.products.unshift(newProduct);
    this.save();
    return newProduct;
  }
  updateProduct(id, updates) {
    const index = this.data.products.findIndex((p) => p.id === id);
    if (index === -1) return null;
    const existing = this.data.products[index];
    const price = updates.price !== void 0 ? Number(updates.price) : existing.price;
    const salePrice = updates.salePrice !== void 0 ? updates.salePrice ? Number(updates.salePrice) : void 0 : existing.salePrice;
    const discountPercentage = salePrice && salePrice < price ? Math.round((price - salePrice) / price * 100) : void 0;
    const updatedStock = updates.stock !== void 0 ? Number(updates.stock) : existing.stock;
    const sizes = updates.sizes && updates.sizes.length > 0 ? updates.sizes : existing.sizes;
    let variants = updates.variants !== void 0 ? updates.variants : existing.variants;
    if (!variants || variants.length === 0 || variants.every((v) => v.stock <= 0) && updatedStock > 0 || updates.stock !== void 0 || updates.sizes !== void 0) {
      if (updatedStock > 0) {
        const perSize = Math.max(1, Math.floor(updatedStock / sizes.length));
        const remainder = Math.max(0, updatedStock - perSize * sizes.length);
        variants = sizes.map((s, idx) => ({
          size: s,
          stock: idx === 0 ? perSize + remainder : perSize
        }));
      } else {
        variants = sizes.map((s) => ({ size: s, stock: 0 }));
      }
    }
    let images = existing.images;
    if (updates.images !== void 0) {
      const sanitized = (updates.images || []).filter((img) => typeof img === "string" && img.trim().length > 3).map((img) => img.trim());
      images = sanitized.length > 0 ? sanitized : existing.images;
    }
    const thumbnail = images && images.length > 0 ? images[0] : updates.thumbnail || existing.thumbnail;
    const updated = {
      ...existing,
      ...updates,
      price,
      salePrice,
      discountPercentage,
      stock: updatedStock,
      sizes,
      variants,
      images,
      thumbnail,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.data.products[index] = updated;
    this.save();
    return updated;
  }
  deleteProduct(id) {
    const prevLen = this.data.products.length;
    this.data.products = this.data.products.filter((p) => p.id !== id);
    if (this.data.products.length !== prevLen) {
      this.save();
      return true;
    }
    return false;
  }
  // --- CATEGORIES ---
  getCategories() {
    return this.data.categories.map((c) => {
      const count = this.data.products.filter((p) => p.published && (p.categorySlug === c.slug || p.category.toLowerCase() === c.name.toLowerCase())).length;
      return { ...c, itemCount: count };
    });
  }
  createCategory(cat) {
    const newCat = {
      id: "cat-" + Date.now(),
      name: cat.name || "New Category",
      slug: (cat.name || "new-category").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: cat.description || "",
      image: cat.image || "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
      order: this.data.categories.length + 1,
      featured: !!cat.featured
    };
    this.data.categories.push(newCat);
    this.save();
    return newCat;
  }
  updateCategory(id, updates) {
    const idx = this.data.categories.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    this.data.categories[idx] = { ...this.data.categories[idx], ...updates };
    this.save();
    return this.data.categories[idx];
  }
  deleteCategory(id) {
    const prevLen = this.data.categories.length;
    this.data.categories = this.data.categories.filter((c) => c.id !== id);
    if (this.data.categories.length !== prevLen) {
      this.save();
      return true;
    }
    return false;
  }
  // --- ORDERS ---
  getOrders(filters) {
    let list = [...this.data.orders];
    if (filters?.customerId) {
      list = list.filter((o) => o.customerId === filters.customerId);
    }
    if (filters?.phone) {
      list = list.filter((o) => o.phone.includes(filters.phone));
    }
    if (filters?.status && filters.status !== "all") {
      list = list.filter((o) => o.orderStatus === filters.status);
    }
    if (filters?.paymentStatus && filters.paymentStatus !== "all") {
      list = list.filter((o) => o.paymentStatus === filters.paymentStatus);
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase().trim();
      list = list.filter(
        (o) => o.orderNumber.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q) || o.phone.includes(q) || o.transactionId && o.transactionId.toLowerCase().includes(q)
      );
    }
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
  getOrderById(idOrNumber) {
    return this.data.orders.find((o) => o.id === idOrNumber || o.orderNumber === idOrNumber);
  }
  createOrder(orderInput) {
    const orderItems = [];
    let subtotal = 0;
    for (const item of orderInput.items) {
      const product = this.getProductByIdOrSlug(item.productId);
      if (!product) {
        return { order: null, error: `Product ${item.productId} not found` };
      }
      if (!product.published) {
        return { order: null, error: `Product "${product.name}" is not currently available` };
      }
      if (product.stock < item.quantity) {
        return { order: null, error: `Insufficient stock for "${product.name}". Available: ${product.stock}` };
      }
      const unitPrice = product.salePrice && product.salePrice > 0 ? product.salePrice : product.price;
      const lineTotal = unitPrice * item.quantity;
      subtotal += lineTotal;
      orderItems.push({
        productId: product.id,
        name: product.name,
        price: unitPrice,
        image: product.thumbnail || product.images[0] || "",
        selectedColor: item.selectedColor,
        selectedSize: item.selectedSize,
        quantity: item.quantity,
        sku: product.sku,
        total: lineTotal
      });
      product.stock = Math.max(0, product.stock - item.quantity);
      if (product.variants) {
        const v = product.variants.find((varItem) => varItem.size === item.selectedSize);
        if (v) {
          v.stock = Math.max(0, v.stock - item.quantity);
        }
      }
    }
    const settings2 = this.data.settings;
    let deliveryCharge = 0;
    if (!settings2.freeDeliveryEnabled) {
      if (orderInput.district.toLowerCase().includes("dhaka")) {
        deliveryCharge = settings2.dhakaDeliveryFee || 60;
      } else {
        deliveryCharge = settings2.outsideDhakaDeliveryFee || 120;
      }
    }
    const total = subtotal + deliveryCharge;
    const randomSuffix = Math.floor(1e3 + Math.random() * 9e3);
    const orderNumber = `FCF-2026-${randomSuffix}`;
    const newOrder = {
      id: "ord-" + Date.now(),
      orderNumber,
      customerId: orderInput.customerId,
      customerName: orderInput.customerName.trim(),
      phone: orderInput.phone.trim(),
      email: orderInput.email?.trim() || "",
      address: orderInput.address.trim(),
      district: orderInput.district.trim(),
      thanaArea: orderInput.thanaArea.trim(),
      postalCode: orderInput.postalCode?.trim() || "",
      customerNotes: orderInput.customerNotes?.trim() || "",
      items: orderItems,
      subtotal,
      deliveryCharge,
      discount: 0,
      total,
      paymentMethod: orderInput.paymentMethod,
      paymentStatus: "pending",
      senderPhone: orderInput.senderPhone?.trim(),
      transactionId: orderInput.transactionId?.trim(),
      orderStatus: orderInput.paymentMethod === "cod" ? "Pending" : "Payment Pending",
      createdAt: (/* @__PURE__ */ new Date()).toISOString(),
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.data.orders.unshift(newOrder);
    this.updateCustomerStats(orderInput.phone, orderInput.customerName, total, orderInput.email, orderInput.address, orderInput.district, orderInput.thanaArea);
    this.save();
    return { order: newOrder };
  }
  updateCustomerStats(phone, name, orderAmount, email, address, district, thanaArea) {
    let customer = this.data.customers.find((c) => c.phone === phone);
    if (!customer) {
      customer = {
        id: "cust-" + Date.now(),
        name,
        email: email || "",
        phone,
        address: address || "",
        district: district || "",
        thanaArea: thanaArea || "",
        totalOrders: 1,
        totalSpent: orderAmount,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      this.data.customers.push(customer);
    } else {
      customer.totalOrders += 1;
      customer.totalSpent += orderAmount;
      if (name) customer.name = name;
      if (email) customer.email = email;
      if (address) customer.address = address;
      if (district) customer.district = district;
      if (thanaArea) customer.thanaArea = thanaArea;
    }
  }
  updateOrderStatus(id, status, adminNotes) {
    const order = this.getOrderById(id);
    if (!order) return null;
    order.orderStatus = status;
    if (adminNotes !== void 0) order.adminNotes = adminNotes;
    order.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    this.save();
    return order;
  }
  verifyPayment(id, paymentStatus, transactionId, adminNotes) {
    const order = this.getOrderById(id);
    if (!order) return null;
    order.paymentStatus = paymentStatus;
    if (transactionId) order.transactionId = transactionId;
    if (adminNotes !== void 0) order.adminNotes = adminNotes;
    if (paymentStatus === "verified" && (order.orderStatus === "Payment Pending" || order.orderStatus === "Pending")) {
      order.orderStatus = "Payment Verified";
    }
    order.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    this.save();
    return order;
  }
  // --- REVIEWS ---
  getReviewsForProduct(productId) {
    return this.data.reviews.filter((r) => r.productId === productId);
  }
  addReview(reviewData) {
    const newRev = {
      ...reviewData,
      id: "rev-" + Date.now(),
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    this.data.reviews.unshift(newRev);
    const prodReviews = this.data.reviews.filter((r) => r.productId === reviewData.productId);
    const avg = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
    const prod = this.getProductByIdOrSlug(reviewData.productId);
    if (prod) {
      prod.rating = Number(avg.toFixed(1));
      prod.reviewCount = prodReviews.length;
    }
    this.save();
    return newRev;
  }
  // --- SETTINGS ---
  getSettings() {
    return this.data.settings;
  }
  updateSettings(updates) {
    this.data.settings = { ...this.data.settings, ...updates };
    this.save();
    return this.data.settings;
  }
  // --- CUSTOMERS ---
  getCustomers() {
    return this.data.customers.map((c) => ({
      id: c.id,
      name: c.name,
      email: c.email,
      phone: c.phone,
      address: c.address,
      district: c.district,
      thanaArea: c.thanaArea,
      totalOrders: c.totalOrders,
      totalSpent: c.totalSpent,
      createdAt: c.createdAt
    }));
  }
  // --- ADMIN AUTH ---
  findAdminByUsername(username) {
    return this.data.admins.find((a) => a.username.toLowerCase() === username.toLowerCase());
  }
  updateAdminPassword(username, newPasswordPlain) {
    const admin = this.findAdminByUsername(username);
    if (!admin) return false;
    const salt = import_bcryptjs.default.genSaltSync(10);
    admin.passwordHash = import_bcryptjs.default.hashSync(newPasswordPlain, salt);
    admin.mustChangePassword = false;
    this.save();
    return true;
  }
  // --- ANALYTICS ---
  getAnalytics() {
    const orders3 = this.data.orders;
    const products2 = this.data.products;
    const totalRevenue = orders3.filter((o) => o.orderStatus !== "Cancelled").reduce((sum, o) => sum + o.total, 0);
    const totalOrders = orders3.length;
    const pendingOrders = orders3.filter((o) => o.orderStatus === "Pending" || o.orderStatus === "Payment Pending").length;
    const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const todaysOrders = orders3.filter((o) => o.createdAt.startsWith(today)).length;
    const lowStockProducts = products2.filter((p) => p.stock > 0 && p.stock <= 5).length;
    const outOfStockProducts = products2.filter((p) => p.stock === 0).length;
    const pendingPayments = orders3.filter((o) => o.paymentStatus === "pending" && (o.paymentMethod === "bkash" || o.paymentMethod === "nagad")).length;
    const monthlyRevenue = [
      { month: "Mar", revenue: 145e3, orders: 74 },
      { month: "Apr", revenue: 198e3, orders: 98 },
      { month: "May", revenue: 26e4, orders: 132 },
      { month: "Jun", revenue: 31e4, orders: 155 },
      { month: "Jul", revenue: 385e3, orders: 190 },
      { month: "Aug", revenue: totalRevenue > 0 ? totalRevenue : 42e4, orders: totalOrders > 0 ? totalOrders : 210 }
    ];
    const popularProducts = products2.slice(0, 5).map((p) => ({
      id: p.id,
      name: p.name,
      sku: p.sku,
      category: p.category,
      price: p.salePrice || p.price,
      stock: p.stock,
      soldCount: Math.floor(Math.random() * 40) + 10,
      image: p.thumbnail
    }));
    return {
      totalRevenue,
      totalOrders,
      pendingOrders,
      todaysOrders,
      totalProducts: products2.length,
      lowStockProducts,
      outOfStockProducts,
      pendingPayments,
      monthlyRevenue,
      popularProducts
    };
  }
};
var db = new Database();

// src/db/index.ts
var import_node_postgres = require("drizzle-orm/node-postgres");
var import_pg = __toESM(require("pg"), 1);

// src/db/schema.ts
var schema_exports = {};
__export(schema_exports, {
  admins: () => admins,
  categories: () => categories,
  customers: () => customers,
  orders: () => orders,
  products: () => products,
  reviews: () => reviews,
  settings: () => settings
});
var import_pg_core = require("drizzle-orm/pg-core");
var categories = (0, import_pg_core.pgTable)("categories", {
  id: (0, import_pg_core.text)("id").primaryKey(),
  name: (0, import_pg_core.text)("name").notNull(),
  slug: (0, import_pg_core.text)("slug").notNull().unique(),
  description: (0, import_pg_core.text)("description"),
  imageUrl: (0, import_pg_core.text)("image_url"),
  itemCount: (0, import_pg_core.integer)("item_count").default(0)
});
var products = (0, import_pg_core.pgTable)("products", {
  id: (0, import_pg_core.text)("id").primaryKey(),
  name: (0, import_pg_core.text)("name").notNull(),
  slug: (0, import_pg_core.text)("slug").notNull().unique(),
  sku: (0, import_pg_core.text)("sku").notNull().unique(),
  description: (0, import_pg_core.text)("description").notNull(),
  details: (0, import_pg_core.text)("details"),
  category: (0, import_pg_core.text)("category").notNull(),
  price: (0, import_pg_core.integer)("price").notNull(),
  salePrice: (0, import_pg_core.integer)("sale_price"),
  costPrice: (0, import_pg_core.integer)("cost_price"),
  stock: (0, import_pg_core.integer)("stock").notNull().default(0),
  colors: (0, import_pg_core.jsonb)("colors").$type().default([]),
  sizes: (0, import_pg_core.jsonb)("sizes").$type().default([]),
  images: (0, import_pg_core.jsonb)("images").$type().default([]),
  thumbnail: (0, import_pg_core.text)("thumbnail").notNull(),
  isFeatured: (0, import_pg_core.boolean)("is_featured").default(false),
  isNewArrival: (0, import_pg_core.boolean)("is_new_arrival").default(false),
  isBestSeller: (0, import_pg_core.boolean)("is_best_seller").default(false),
  rating: (0, import_pg_core.doublePrecision)("rating").default(5),
  reviewCount: (0, import_pg_core.integer)("review_count").default(0),
  createdAt: (0, import_pg_core.text)("created_at").notNull()
});
var orders = (0, import_pg_core.pgTable)("orders", {
  id: (0, import_pg_core.text)("id").primaryKey(),
  orderNumber: (0, import_pg_core.text)("order_number").notNull().unique(),
  customerName: (0, import_pg_core.text)("customer_name").notNull(),
  customerPhone: (0, import_pg_core.text)("customer_phone").notNull(),
  customerEmail: (0, import_pg_core.text)("customer_email"),
  shippingAddress: (0, import_pg_core.text)("shipping_address").notNull(),
  district: (0, import_pg_core.text)("district").notNull(),
  thanaArea: (0, import_pg_core.text)("thana_area"),
  items: (0, import_pg_core.jsonb)("items").$type().notNull(),
  subtotal: (0, import_pg_core.integer)("subtotal").notNull(),
  shippingFee: (0, import_pg_core.integer)("shipping_fee").notNull().default(0),
  discount: (0, import_pg_core.integer)("discount").notNull().default(0),
  total: (0, import_pg_core.integer)("total").notNull(),
  paymentMethod: (0, import_pg_core.text)("payment_method").notNull(),
  // 'cod' | 'bkash' | 'nagad'
  paymentStatus: (0, import_pg_core.text)("payment_status").notNull().default("pending"),
  // 'pending' | 'verified' | 'failed'
  orderStatus: (0, import_pg_core.text)("order_status").notNull().default("Pending"),
  // 'Pending' | 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled'
  transactionId: (0, import_pg_core.text)("transaction_id"),
  senderPhone: (0, import_pg_core.text)("sender_phone"),
  notes: (0, import_pg_core.text)("notes"),
  trackingSteps: (0, import_pg_core.jsonb)("tracking_steps").$type().default([]),
  createdAt: (0, import_pg_core.text)("created_at").notNull()
});
var customers = (0, import_pg_core.pgTable)("customers", {
  id: (0, import_pg_core.text)("id").primaryKey(),
  name: (0, import_pg_core.text)("name").notNull(),
  email: (0, import_pg_core.text)("email"),
  phone: (0, import_pg_core.text)("phone").notNull().unique(),
  address: (0, import_pg_core.text)("address").notNull(),
  district: (0, import_pg_core.text)("district").notNull(),
  thanaArea: (0, import_pg_core.text)("thana_area"),
  totalOrders: (0, import_pg_core.integer)("total_orders").notNull().default(0),
  totalSpent: (0, import_pg_core.integer)("total_spent").notNull().default(0),
  createdAt: (0, import_pg_core.text)("created_at").notNull()
});
var admins = (0, import_pg_core.pgTable)("admins", {
  id: (0, import_pg_core.text)("id").primaryKey(),
  username: (0, import_pg_core.text)("username").notNull().unique(),
  passwordHash: (0, import_pg_core.text)("password_hash").notNull(),
  name: (0, import_pg_core.text)("name").notNull(),
  role: (0, import_pg_core.text)("role").notNull().default("admin"),
  mustChangePassword: (0, import_pg_core.boolean)("must_change_password").default(false)
});
var settings = (0, import_pg_core.pgTable)("settings", {
  id: (0, import_pg_core.text)("id").primaryKey().default("main_settings"),
  storeName: (0, import_pg_core.text)("store_name").notNull(),
  tagline: (0, import_pg_core.text)("tagline"),
  phone: (0, import_pg_core.text)("phone").notNull(),
  bkashNumber: (0, import_pg_core.text)("bkash_number").notNull(),
  nagadNumber: (0, import_pg_core.text)("nagad_number").notNull(),
  email: (0, import_pg_core.text)("email").notNull(),
  address: (0, import_pg_core.text)("address").notNull(),
  freeDeliveryThreshold: (0, import_pg_core.integer)("free_delivery_threshold").default(0),
  deliveryFee: (0, import_pg_core.integer)("delivery_fee").default(0),
  currencySymbol: (0, import_pg_core.text)("currency_symbol").default("\u09F3"),
  currencyCode: (0, import_pg_core.text)("currency_code").default("BDT"),
  announcementText: (0, import_pg_core.text)("announcement_text"),
  announcementActive: (0, import_pg_core.boolean)("announcement_active").default(true),
  facebookUrl: (0, import_pg_core.text)("facebook_url"),
  instagramUrl: (0, import_pg_core.text)("instagram_url")
});
var reviews = (0, import_pg_core.pgTable)("reviews", {
  id: (0, import_pg_core.text)("id").primaryKey(),
  productId: (0, import_pg_core.text)("product_id").notNull(),
  customerName: (0, import_pg_core.text)("customer_name").notNull(),
  rating: (0, import_pg_core.integer)("rating").notNull().default(5),
  comment: (0, import_pg_core.text)("comment").notNull(),
  verifiedPurchase: (0, import_pg_core.boolean)("verified_purchase").default(true),
  createdAt: (0, import_pg_core.text)("created_at").notNull()
});

// src/db/index.ts
var { Pool } = import_pg.default;
var createPool = () => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool({
      host: process.env.SQL_HOST,
      user: process.env.SQL_USER,
      password: process.env.SQL_PASSWORD,
      database: process.env.SQL_DB_NAME,
      max: 10,
      connectionTimeoutMillis: 15e3
    });
    global._postgresPool.on("error", (err) => {
      console.error("Unexpected error on idle SQL pool client:", err);
    });
  }
  return global._postgresPool;
};
var pool = createPool();
var sqlDb = (0, import_node_postgres.drizzle)(pool, { schema: schema_exports });

// server/seedSql.ts
var import_bcryptjs2 = __toESM(require("bcryptjs"), 1);
async function seedCloudSql() {
  try {
    if (!process.env.SQL_HOST || !process.env.SQL_USER) {
      console.log("No SQL credentials present, skipping Cloud SQL seed");
      return;
    }
    const existingSettings = await sqlDb.select().from(settings).limit(1);
    if (existingSettings.length === 0) {
      await sqlDb.insert(settings).values({
        id: "main_settings",
        storeName: INITIAL_SETTINGS.storeName,
        tagline: INITIAL_SETTINGS.tagline,
        phone: INITIAL_SETTINGS.phone,
        bkashNumber: INITIAL_SETTINGS.bkashNumber,
        nagadNumber: INITIAL_SETTINGS.nagadNumber,
        email: INITIAL_SETTINGS.email,
        address: INITIAL_SETTINGS.address,
        freeDeliveryThreshold: INITIAL_SETTINGS.freeDeliveryThreshold,
        deliveryFee: 0,
        currencySymbol: "\u09F3",
        currencyCode: "BDT",
        announcementText: "\u{1F525} FREE Home Delivery Nationwide across Bangladesh on all orders!",
        announcementActive: true,
        facebookUrl: INITIAL_SETTINGS.facebookUrl,
        instagramUrl: INITIAL_SETTINGS.instagramUrl
      });
      console.log("Seeded Cloud SQL store settings.");
    }
    const existingAdmins = await sqlDb.select().from(admins).limit(1);
    if (existingAdmins.length === 0) {
      const salt = import_bcryptjs2.default.genSaltSync(10);
      const passwordHash = import_bcryptjs2.default.hashSync("Protect26", salt);
      await sqlDb.insert(admins).values({
        id: "admin-1",
        username: "mrkbd",
        passwordHash,
        name: "Master Admin",
        role: "superadmin",
        mustChangePassword: false
      });
      console.log("Seeded Cloud SQL master admin.");
    }
    const existingCats = await sqlDb.select().from(categories).limit(1);
    if (existingCats.length === 0) {
      for (const cat of INITIAL_CATEGORIES) {
        await sqlDb.insert(categories).values({
          id: cat.id,
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          imageUrl: cat.image,
          itemCount: 0
        });
      }
      console.log("Seeded Cloud SQL categories.");
    }
    const existingProds = await sqlDb.select().from(products).limit(1);
    if (existingProds.length === 0) {
      for (const p of INITIAL_PRODUCTS) {
        await sqlDb.insert(products).values({
          id: p.id,
          name: p.name,
          slug: p.slug,
          sku: p.sku,
          description: p.description,
          details: p.material || "",
          category: p.category,
          price: p.price,
          salePrice: p.salePrice || null,
          costPrice: p.costPrice || null,
          stock: p.stock,
          colors: p.colors || [],
          sizes: p.sizes || [],
          images: p.images || [],
          thumbnail: p.thumbnail,
          isFeatured: !!p.featured,
          isNewArrival: !!p.newArrival,
          isBestSeller: !!p.bestSeller,
          rating: p.rating || 5,
          reviewCount: p.reviewCount || 0,
          createdAt: p.createdAt || (/* @__PURE__ */ new Date()).toISOString()
        });
      }
      console.log("Seeded Cloud SQL products.");
    }
  } catch (err) {
    console.error("Error seeding Cloud SQL:", err);
  }
}

// server/geminiService.ts
var import_genai = require("@google/genai");
var aiClient = null;
function getAiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. AI features will fallback gracefully.");
    }
    aiClient = new import_genai.GoogleGenAI({ apiKey: apiKey || "dummy-key-for-dev" });
  }
  return aiClient;
}
async function getAiStylistAdvice(params) {
  try {
    const ai = getAiClient();
    const model = "gemini-2.5-flash";
    const systemInstruction = `You are "FCF Personal AI Stylist" for "Favy Cravy Fits 2.0", a premium modern menswear brand in Bangladesh.
Your goal is to provide sophisticated, practical, and highly tailored fashion advice for Bangladeshi men.
Consider the local sub-tropical climate (Dhaka, Chittagong, Sylhet), styling for events (casual hangouts in Banani/Gulshan/Dhanmondi, university/office, weddings, vacations, resort wear), fabric suitability (linen, 240+ GSM cotton, Oxford weaves, Mercerized knit), and color coordination.
When appropriate, use Google Search to fetch up-to-date fashion trends, weather contexts, or styling inspirations.
Recommend specific styling tips, shoes/accessories pairing (e.g. loafers, Chelsea boots, minimalist sneakers, leather straps), and tone recommendations.
Always maintain a refined, minimalist, confident, and respectful tone. Return clear, elegant markdown with markdown bullet points and headings.`;
    const contents = [
      {
        role: "user",
        parts: [
          {
            text: `Customer Question: ${params.userQuery}
${params.userOccasion ? `Occasion / Setting: ${params.userOccasion}` : ""}
${params.userBudget ? `Budget Range: \u09F3${params.userBudget} BDT` : ""}
${params.selectedProduct ? `Currently viewing product: "${params.selectedProduct.name}" (${params.selectedProduct.category}, Material: ${params.selectedProduct.material || "Premium woven"}, Price: \u09F3${params.selectedProduct.salePrice || params.selectedProduct.price})` : ""}
${params.availableProducts && params.availableProducts.length ? `Store inventory items available to reference:
${params.availableProducts.map((p) => `- ${p.name} (\u09F3${p.salePrice || p.price}, ${p.category})`).join("\n")}` : ""}

Please provide top-tier styling recommendations and outfit pairing advice.`
          }
        ]
      }
    ];
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
        tools: [{ googleSearch: {} }]
        // Google Search Grounding
      }
    });
    const text2 = response.text || "Here are our recommendations for your fit.";
    const searchGroundingMetadata = response.candidates?.[0]?.groundingMetadata;
    return {
      text: text2,
      groundingChunks: searchGroundingMetadata?.groundingChunks || [],
      webSearchQueries: searchGroundingMetadata?.webSearchQueries || []
    };
  } catch (error) {
    console.error("Gemini Search Stylist Error:", error);
    return {
      text: `For a versatile and sharp look, we recommend pairing structured Oxford shirts or Cuban resort shirts with our tailored single-pleat ankle-crop trousers or raw indigo selvedge denim. Complete the aesthetic with clean minimalist leather sneakers or suede loafers.`,
      groundingChunks: [],
      webSearchQueries: []
    };
  }
}
async function getAiStoreAndDeliveryInfo(params) {
  try {
    const ai = getAiClient();
    const model = "gemini-2.5-flash";
    const systemInstruction = `You are the Store & Logistics AI Assistant for "Favy Cravy Fits 2.0" in Bangladesh.
Our flagship boutique is located at: Road 11, Block D, Banani, Dhaka 1213, Bangladesh (Near Kemal Ataturk Avenue).
We provide Free Home Delivery across all 64 districts of Bangladesh (Dhaka 24-48 hrs, Outside Dhaka 48-72 hrs via Steedfast/Pathao/eCourier).
Use Google Maps grounding to provide accurate real-world locations, routes, landmarks, travel tips, and verify districts, Banani landmarks, or nearby hubs for customers.
Be helpful, concise, and clear.`;
    const contents = [
      {
        role: "user",
        parts: [
          {
            text: `Customer Query: ${params.userQuery}
${params.userLocation ? `Customer stated location: ${params.userLocation}` : ""}
${params.latitude && params.longitude ? `User coordinates: ${params.latitude}, ${params.longitude}` : ""}`
          }
        ]
      }
    ];
    const toolConfig = {};
    if (params.latitude && params.longitude) {
      toolConfig.retrievalConfig = {
        latLng: {
          latitude: params.latitude,
          longitude: params.longitude
        }
      };
    }
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        temperature: 0.5,
        tools: [{ googleMaps: toolConfig }]
        // Google Maps Grounding
      }
    });
    const text2 = response.text || "Our flagship boutique is located at Road 11, Block D, Banani, Dhaka.";
    const mapsGroundingMetadata = response.candidates?.[0]?.groundingMetadata;
    return {
      text: text2,
      groundingChunks: mapsGroundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Gemini Maps Assistant Error:", error);
    return {
      text: `Our flagship boutique is located at Road 11, Block D, Banani, Dhaka (Open Daily 11:00 AM - 10:00 PM). We also deliver freely to all 64 districts in Bangladesh with rapid 24-48 hour fulfillment in Dhaka.`,
      groundingChunks: []
    };
  }
}

// server.ts
import_dotenv.default.config();
seedCloudSql().catch((err) => console.log("SQL init note:", err));
var JWT_SECRET = process.env.JWT_SECRET || "favy_cravy_fits_jwt_secret_key_2026";
var PORT = 3e3;
var UPLOADS_DIR = import_path2.default.join(process.cwd(), "uploads");
if (!import_fs2.default.existsSync(UPLOADS_DIR)) {
  import_fs2.default.mkdirSync(UPLOADS_DIR, { recursive: true });
}
var storage = import_multer.default.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = import_path2.default.extname(file.originalname) || ".jpg";
    cb(null, "fcf-" + uniqueSuffix + ext);
  }
});
var upload = (0, import_multer.default)({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  // 10MB limit
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  }
});
function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized: Admin authentication token missing" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = import_jsonwebtoken.default.verify(token, JWT_SECRET);
    if (decoded.role !== "admin" && decoded.role !== "superadmin") {
      return res.status(403).json({ error: "Forbidden: Insufficient privileges" });
    }
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Unauthorized: Invalid or expired session token" });
  }
}
async function startServer() {
  const app = (0, import_express.default)();
  app.use((0, import_cors.default)());
  app.use(import_express.default.json({ limit: "15mb" }));
  app.use(import_express.default.urlencoded({ extended: true, limit: "15mb" }));
  app.use("/uploads", import_express.default.static(UPLOADS_DIR));
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", store: "Favy Cravy Fits 2.0", timestamp: (/* @__PURE__ */ new Date()).toISOString() });
  });
  app.post("/api/upload", upload.array("images", 8), (req, res) => {
    try {
      const files = req.files;
      if (!files || files.length === 0) {
        return res.status(400).json({ error: "No files were uploaded" });
      }
      const urls = files.map((file) => `/uploads/${file.filename}`);
      res.json({ urls, count: urls.length });
    } catch (err) {
      res.status(500).json({ error: err.message || "File upload failed" });
    }
  });
  app.post("/api/upload-base64", (req, res) => {
    try {
      const { imageBase64, filename } = req.body;
      if (!imageBase64) {
        return res.status(400).json({ error: "Image data missing" });
      }
      const matches = imageBase64.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (!matches || matches.length !== 3) {
        return res.status(400).json({ error: "Invalid base64 string" });
      }
      const ext = matches[1].split("/")[1] || "jpg";
      const buffer = Buffer.from(matches[2], "base64");
      const safeFilename = "fcf-" + Date.now() + "-" + Math.round(Math.random() * 1e6) + "." + ext;
      const filePath = import_path2.default.join(UPLOADS_DIR, safeFilename);
      import_fs2.default.writeFileSync(filePath, buffer);
      res.json({ url: `/uploads/${safeFilename}` });
    } catch (err) {
      res.status(500).json({ error: err.message || "Image processing failed" });
    }
  });
  app.post("/api/auth/admin/login", (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required" });
    }
    const admin = db.findAdminByUsername(username);
    if (!admin) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const isMatch = import_bcryptjs3.default.compareSync(password, admin.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    const token = import_jsonwebtoken.default.sign(
      { id: admin.id, username: admin.username, role: admin.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.json({
      token,
      user: {
        id: admin.id,
        username: admin.username,
        name: admin.name,
        role: admin.role,
        mustChangePassword: admin.mustChangePassword
      }
    });
  });
  app.get("/api/auth/admin/me", requireAdmin, (req, res) => {
    const admin = db.findAdminByUsername(req.user.username);
    if (!admin) {
      return res.status(404).json({ error: "Admin not found" });
    }
    res.json({
      user: {
        id: admin.id,
        username: admin.username,
        name: admin.name,
        role: admin.role,
        mustChangePassword: admin.mustChangePassword
      }
    });
  });
  app.post("/api/auth/admin/change-password", requireAdmin, (req, res) => {
    const { oldPassword, newPassword } = req.body;
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ error: "New password must be at least 6 characters" });
    }
    const admin = db.findAdminByUsername(req.user.username);
    if (!admin) {
      return res.status(404).json({ error: "Admin not found" });
    }
    if (oldPassword) {
      const isMatch = import_bcryptjs3.default.compareSync(oldPassword, admin.passwordHash);
      if (!isMatch) {
        return res.status(400).json({ error: "Current password is incorrect" });
      }
    }
    db.updateAdminPassword(admin.username, newPassword);
    res.json({ success: true, message: "Password updated successfully" });
  });
  app.get("/api/products", (req, res) => {
    const { category, search, featured, newArrival, bestSeller, minPrice, maxPrice, size, color, sort } = req.query;
    const products2 = db.getProducts({
      category,
      search,
      publishedOnly: true,
      featured: featured === "true",
      newArrival: newArrival === "true",
      bestSeller: bestSeller === "true",
      minPrice: minPrice ? Number(minPrice) : void 0,
      maxPrice: maxPrice ? Number(maxPrice) : void 0,
      size,
      color,
      sort
    });
    res.json({ products: products2, total: products2.length });
  });
  app.get("/api/products/:idOrSlug", (req, res) => {
    const product = db.getProductByIdOrSlug(req.params.idOrSlug);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    const reviews3 = db.getReviewsForProduct(product.id);
    res.json({ product, reviews: reviews3 });
  });
  app.get("/api/categories", (_req, res) => {
    const categories2 = db.getCategories();
    res.json({ categories: categories2 });
  });
  app.get("/api/settings", (_req, res) => {
    const settings2 = db.getSettings();
    res.json({ settings: settings2 });
  });
  app.post("/api/ai/stylist", async (req, res) => {
    try {
      const { userQuery, selectedProduct, userOccasion, userBudget } = req.body;
      if (!userQuery) {
        return res.status(400).json({ error: "userQuery is required" });
      }
      const availableProducts = db.getProducts({ publishedOnly: true });
      const result = await getAiStylistAdvice({
        userQuery,
        selectedProduct,
        userOccasion,
        userBudget,
        availableProducts
      });
      res.json(result);
    } catch (err) {
      console.error("AI Stylist endpoint error:", err);
      res.status(500).json({ error: err.message || "AI Stylist consultation failed" });
    }
  });
  app.post("/api/ai/store-locator", async (req, res) => {
    try {
      const { userQuery, userLocation, latitude, longitude } = req.body;
      if (!userQuery) {
        return res.status(400).json({ error: "userQuery is required" });
      }
      const result = await getAiStoreAndDeliveryInfo({
        userQuery,
        userLocation,
        latitude,
        longitude
      });
      res.json(result);
    } catch (err) {
      console.error("AI Store locator endpoint error:", err);
      res.status(500).json({ error: err.message || "Store locator query failed" });
    }
  });
  app.post("/api/orders", (req, res) => {
    const {
      customerId,
      customerName,
      phone,
      email,
      address,
      district,
      thanaArea,
      postalCode,
      customerNotes,
      items,
      paymentMethod,
      senderPhone,
      transactionId
    } = req.body;
    if (!customerName || !phone || !address || !district || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Please provide all required checkout fields (Name, Phone, Address, District, Items)" });
    }
    if (paymentMethod !== "bkash" && paymentMethod !== "nagad" && paymentMethod !== "cod") {
      return res.status(400).json({ error: "Invalid payment method" });
    }
    if ((paymentMethod === "bkash" || paymentMethod === "nagad") && !transactionId) {
      return res.status(400).json({ error: "Transaction ID is required for mobile payments" });
    }
    const result = db.createOrder({
      customerId,
      customerName,
      phone,
      email,
      address,
      district,
      thanaArea: thanaArea || district,
      postalCode,
      customerNotes,
      items,
      paymentMethod,
      senderPhone,
      transactionId
    });
    if (result.error) {
      return res.status(400).json({ error: result.error });
    }
    res.status(201).json({ order: result.order });
  });
  app.get("/api/orders/:idOrNumber", (req, res) => {
    const order = db.getOrderById(req.params.idOrNumber);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ order });
  });
  app.post("/api/orders/track", (req, res) => {
    const { orderNumber, phone } = req.body;
    if (!orderNumber || !phone) {
      return res.status(400).json({ error: "Order Number and Phone are required" });
    }
    const order = db.getOrderById(orderNumber.trim());
    if (!order || !order.phone.includes(phone.trim().slice(-6))) {
      return res.status(404).json({ error: "No matching order found with the provided details" });
    }
    res.json({ order });
  });
  app.get("/api/customer/orders-by-phone", (req, res) => {
    const phone = req.query.phone;
    if (!phone) {
      return res.status(400).json({ error: "Phone number is required" });
    }
    const orders3 = db.getOrders({ phone });
    res.json({ orders: orders3 });
  });
  app.get("/api/products/:productId/reviews", (req, res) => {
    const reviews3 = db.getReviewsForProduct(req.params.productId);
    res.json({ reviews: reviews3 });
  });
  app.post("/api/products/:productId/reviews", (req, res) => {
    const { customerName, rating, comment } = req.body;
    if (!customerName || !rating || !comment) {
      return res.status(400).json({ error: "Name, Rating, and Comment are required" });
    }
    const review = db.addReview({
      productId: req.params.productId,
      customerName,
      rating: Math.min(5, Math.max(1, Number(rating))),
      comment,
      verifiedPurchase: true
    });
    res.status(201).json({ review });
  });
  app.get("/api/admin/products", requireAdmin, (req, res) => {
    const { category, search } = req.query;
    const products2 = db.getProducts({
      category,
      search,
      publishedOnly: false
    });
    res.json({ products: products2 });
  });
  app.post("/api/admin/products", requireAdmin, (req, res) => {
    try {
      const product = db.createProduct(req.body);
      res.status(201).json({ product });
    } catch (err) {
      res.status(400).json({ error: err.message || "Failed to create product" });
    }
  });
  app.put("/api/admin/products/:id", requireAdmin, (req, res) => {
    const updated = db.updateProduct(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json({ product: updated });
  });
  app.patch("/api/admin/products/:id/stock", requireAdmin, (req, res) => {
    const { stock } = req.body;
    if (stock === void 0) {
      return res.status(400).json({ error: "Stock number is required" });
    }
    const updated = db.updateProduct(req.params.id, { stock: Number(stock) });
    if (!updated) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json({ product: updated });
  });
  app.delete("/api/admin/products/:id", requireAdmin, (req, res) => {
    const success = db.deleteProduct(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json({ success: true, message: "Product deleted permanently" });
  });
  app.post("/api/admin/categories", requireAdmin, (req, res) => {
    const category = db.createCategory(req.body);
    res.status(201).json({ category });
  });
  app.put("/api/admin/categories/:id", requireAdmin, (req, res) => {
    const updated = db.updateCategory(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json({ category: updated });
  });
  app.delete("/api/admin/categories/:id", requireAdmin, (req, res) => {
    const success = db.deleteCategory(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json({ success: true });
  });
  app.get("/api/admin/orders", requireAdmin, (req, res) => {
    const { search, status, paymentStatus } = req.query;
    const orders3 = db.getOrders({
      search,
      status,
      paymentStatus
    });
    res.json({ orders: orders3 });
  });
  app.get("/api/admin/orders/:id", requireAdmin, (req, res) => {
    const order = db.getOrderById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ order });
  });
  app.patch("/api/admin/orders/:id/status", requireAdmin, (req, res) => {
    const { status, adminNotes } = req.body;
    if (!status) {
      return res.status(400).json({ error: "Status is required" });
    }
    const order = db.updateOrderStatus(req.params.id, status, adminNotes);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ order });
  });
  app.patch("/api/admin/orders/:id/verify-payment", requireAdmin, (req, res) => {
    const { paymentStatus, transactionId, adminNotes } = req.body;
    if (!paymentStatus) {
      return res.status(400).json({ error: "Payment status is required" });
    }
    const order = db.verifyPayment(req.params.id, paymentStatus, transactionId, adminNotes);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ order });
  });
  app.get("/api/admin/payments", requireAdmin, (_req, res) => {
    const orders3 = db.getOrders();
    const payments = orders3.map((o) => ({
      orderId: o.id,
      orderNumber: o.orderNumber,
      customerName: o.customerName,
      customerPhone: o.phone,
      paymentMethod: o.paymentMethod,
      amount: o.total,
      transactionId: o.transactionId || "N/A",
      senderPhone: o.senderPhone || o.phone,
      paymentStatus: o.paymentStatus,
      orderStatus: o.orderStatus,
      createdAt: o.createdAt
    }));
    res.json({ payments });
  });
  app.get("/api/admin/customers", requireAdmin, (_req, res) => {
    const customers3 = db.getCustomers();
    res.json({ customers: customers3 });
  });
  app.get("/api/admin/settings", requireAdmin, (_req, res) => {
    const settings2 = db.getSettings();
    res.json({ settings: settings2 });
  });
  app.put("/api/admin/settings", requireAdmin, (req, res) => {
    const settings2 = db.updateSettings(req.body);
    res.json({ settings: settings2 });
  });
  app.get("/api/admin/analytics", requireAdmin, (_req, res) => {
    const analytics = db.getAnalytics();
    res.json({ analytics });
  });
  app.get("/api/admin/stats", requireAdmin, (_req, res) => {
    const analytics = db.getAnalytics();
    res.json({ analytics });
  });
  app.post("/api/products", (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      try {
        const decoded = import_jsonwebtoken.default.verify(token, JWT_SECRET);
        if (decoded.role === "admin" || decoded.role === "superadmin") {
          const product = db.createProduct(req.body);
          return res.status(201).json({ product });
        }
      } catch {
      }
    }
    return res.status(401).json({ error: "Unauthorized: Admin authentication token required to publish garments" });
  });
  app.use("/api", (req, res) => {
    res.status(404).json({ error: `API endpoint not found: ${req.method} ${req.originalUrl || req.url}` });
  });
  app.use((err, _req, res, _next) => {
    console.error("API Error:", err);
    res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path2.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(import_path2.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Favy Cravy Fits 2.0 Server running on http://0.0.0.0:${PORT}`);
  });
}
startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
//# sourceMappingURL=server.cjs.map
