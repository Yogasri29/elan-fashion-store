/* ============================================================
   ÉLAN — Universal Fashion Marketplace Catalog & Size Charts
   108 curated products across Women, Men, Kids, Babies & Unisex
   Ages 0–50+ | Budget ₹249 to Premium | Real structured size charts
   ============================================================ */

(function () {
  const SIZE_CHARTS = {
  "women_tops": {
    "title": "Women's Tops, Shirts & Dresses (Inches)",
    "gender": "Women",
    "fields": [
      "bust",
      "waist",
      "hip",
      "shoulder"
    ],
    "rows": [
      {
        "size": "XS",
        "label": "IN 6 / UK 6",
        "bust": [
          31.5,
          33.0
        ],
        "waist": [
          24.5,
          26.0
        ],
        "hip": [
          34.5,
          36.0
        ],
        "shoulder": [
          14.0,
          14.5
        ]
      },
      {
        "size": "S",
        "label": "IN 8 / UK 8",
        "bust": [
          33.5,
          35.0
        ],
        "waist": [
          26.5,
          28.0
        ],
        "hip": [
          36.5,
          38.0
        ],
        "shoulder": [
          14.5,
          15.0
        ]
      },
      {
        "size": "M",
        "label": "IN 10 / UK 10",
        "bust": [
          35.5,
          37.5
        ],
        "waist": [
          28.5,
          30.5
        ],
        "hip": [
          38.5,
          40.5
        ],
        "shoulder": [
          15.0,
          15.5
        ]
      },
      {
        "size": "L",
        "label": "IN 12-14 / UK 12",
        "bust": [
          38.0,
          40.5
        ],
        "waist": [
          31.0,
          33.5
        ],
        "hip": [
          41.0,
          43.5
        ],
        "shoulder": [
          15.5,
          16.2
        ]
      },
      {
        "size": "XL",
        "label": "IN 16 / UK 14",
        "bust": [
          41.0,
          43.5
        ],
        "waist": [
          34.0,
          36.5
        ],
        "hip": [
          44.0,
          46.5
        ],
        "shoulder": [
          16.2,
          16.8
        ]
      },
      {
        "size": "XXL",
        "label": "IN 18 / UK 16",
        "bust": [
          44.0,
          46.5
        ],
        "waist": [
          37.0,
          39.5
        ],
        "hip": [
          47.0,
          49.5
        ],
        "shoulder": [
          16.8,
          17.5
        ]
      }
    ]
  },
  "women_bottoms": {
    "title": "Women's Trousers, Skirts & Jeans (Inches)",
    "gender": "Women",
    "fields": [
      "waist",
      "hip",
      "inseam"
    ],
    "rows": [
      {
        "size": "XS",
        "label": "Waist 25-26",
        "waist": [
          24.5,
          26.0
        ],
        "hip": [
          34.5,
          36.0
        ],
        "inseam": [
          28.0,
          30.5
        ]
      },
      {
        "size": "S",
        "label": "Waist 27-28",
        "waist": [
          26.5,
          28.0
        ],
        "hip": [
          36.5,
          38.0
        ],
        "inseam": [
          28.5,
          31.0
        ]
      },
      {
        "size": "M",
        "label": "Waist 29-30",
        "waist": [
          28.5,
          30.5
        ],
        "hip": [
          38.5,
          40.5
        ],
        "inseam": [
          29.0,
          31.5
        ]
      },
      {
        "size": "L",
        "label": "Waist 31-33",
        "waist": [
          31.0,
          33.5
        ],
        "hip": [
          41.0,
          43.5
        ],
        "inseam": [
          29.5,
          32.0
        ]
      },
      {
        "size": "XL",
        "label": "Waist 34-36",
        "waist": [
          34.0,
          36.5
        ],
        "hip": [
          44.0,
          46.5
        ],
        "inseam": [
          29.5,
          32.0
        ]
      },
      {
        "size": "XXL",
        "label": "Waist 37-39",
        "waist": [
          37.0,
          39.5
        ],
        "hip": [
          47.0,
          49.5
        ],
        "inseam": [
          29.5,
          32.0
        ]
      }
    ]
  },
  "denim_waist": {
    "title": "Denim Waist Sizing (Inches)",
    "gender": "Unisex",
    "fields": [
      "waist",
      "hip",
      "inseam"
    ],
    "rows": [
      {
        "size": "26",
        "label": "26 in",
        "waist": [
          25.5,
          26.5
        ],
        "hip": [
          35.0,
          36.5
        ],
        "inseam": [
          29.0,
          31.5
        ]
      },
      {
        "size": "28",
        "label": "28 in",
        "waist": [
          27.5,
          28.5
        ],
        "hip": [
          37.0,
          38.5
        ],
        "inseam": [
          29.5,
          31.5
        ]
      },
      {
        "size": "30",
        "label": "30 in",
        "waist": [
          29.5,
          30.5
        ],
        "hip": [
          39.0,
          40.5
        ],
        "inseam": [
          30.0,
          32.0
        ]
      },
      {
        "size": "32",
        "label": "32 in",
        "waist": [
          31.5,
          32.5
        ],
        "hip": [
          41.0,
          42.5
        ],
        "inseam": [
          30.0,
          32.0
        ]
      },
      {
        "size": "34",
        "label": "34 in",
        "waist": [
          33.5,
          34.5
        ],
        "hip": [
          43.0,
          44.5
        ],
        "inseam": [
          30.5,
          32.5
        ]
      },
      {
        "size": "36",
        "label": "36 in",
        "waist": [
          35.5,
          36.5
        ],
        "hip": [
          45.0,
          46.5
        ],
        "inseam": [
          30.5,
          32.5
        ]
      }
    ]
  },
  "men_tops": {
    "title": "Men's Shirts, T-Shirts, Jackets & Suits (Inches)",
    "gender": "Men",
    "fields": [
      "chest",
      "waist",
      "shoulder"
    ],
    "rows": [
      {
        "size": "XS",
        "label": "34-36",
        "chest": [
          34.0,
          36.0
        ],
        "waist": [
          28.0,
          30.0
        ],
        "shoulder": [
          16.5,
          17.0
        ]
      },
      {
        "size": "S",
        "label": "36-38",
        "chest": [
          36.5,
          38.5
        ],
        "waist": [
          30.0,
          32.0
        ],
        "shoulder": [
          17.0,
          17.6
        ]
      },
      {
        "size": "M",
        "label": "38-40",
        "chest": [
          39.0,
          41.0
        ],
        "waist": [
          32.0,
          34.0
        ],
        "shoulder": [
          17.6,
          18.2
        ]
      },
      {
        "size": "L",
        "label": "40-42",
        "chest": [
          41.5,
          43.5
        ],
        "waist": [
          34.5,
          36.5
        ],
        "shoulder": [
          18.3,
          19.0
        ]
      },
      {
        "size": "XL",
        "label": "43-45",
        "chest": [
          44.0,
          46.0
        ],
        "waist": [
          37.0,
          39.5
        ],
        "shoulder": [
          19.0,
          19.7
        ]
      },
      {
        "size": "XXL",
        "label": "46-48",
        "chest": [
          46.5,
          48.5
        ],
        "waist": [
          40.0,
          42.5
        ],
        "shoulder": [
          19.8,
          20.5
        ]
      }
    ]
  },
  "men_bottoms": {
    "title": "Men's Trousers, Shorts & Jeans (Inches)",
    "gender": "Men",
    "fields": [
      "waist",
      "hip",
      "inseam"
    ],
    "rows": [
      {
        "size": "28",
        "label": "28 in / S",
        "waist": [
          27.5,
          29.0
        ],
        "hip": [
          36.0,
          37.5
        ],
        "inseam": [
          29.0,
          31.0
        ]
      },
      {
        "size": "30",
        "label": "30 in / S-M",
        "waist": [
          29.5,
          31.0
        ],
        "hip": [
          38.0,
          39.5
        ],
        "inseam": [
          29.5,
          31.5
        ]
      },
      {
        "size": "32",
        "label": "32 in / M",
        "waist": [
          31.5,
          33.0
        ],
        "hip": [
          40.0,
          41.5
        ],
        "inseam": [
          30.0,
          32.0
        ]
      },
      {
        "size": "34",
        "label": "34 in / L",
        "waist": [
          33.5,
          35.0
        ],
        "hip": [
          42.0,
          43.5
        ],
        "inseam": [
          30.0,
          32.0
        ]
      },
      {
        "size": "36",
        "label": "36 in / XL",
        "waist": [
          35.5,
          37.0
        ],
        "hip": [
          44.0,
          45.5
        ],
        "inseam": [
          30.5,
          32.5
        ]
      },
      {
        "size": "38",
        "label": "38 in / XXL",
        "waist": [
          37.5,
          39.5
        ],
        "hip": [
          46.0,
          48.0
        ],
        "inseam": [
          30.5,
          32.5
        ]
      }
    ]
  },
  "kids_apparel": {
    "title": "Kids & Baby Height / Chest Guide (Inches)",
    "gender": "Kids",
    "fields": [
      "height",
      "chest",
      "waist"
    ],
    "rows": [
      {
        "size": "0-6M",
        "label": "0-6 Months",
        "height": [
          22.0,
          26.5
        ],
        "chest": [
          16.5,
          18.0
        ],
        "waist": [
          16.5,
          17.5
        ]
      },
      {
        "size": "6-12M",
        "label": "6-12 Months",
        "height": [
          27.0,
          30.5
        ],
        "chest": [
          18.0,
          19.5
        ],
        "waist": [
          17.5,
          18.5
        ]
      },
      {
        "size": "1-2Y",
        "label": "1-2 Years",
        "height": [
          31.0,
          35.5
        ],
        "chest": [
          19.5,
          21.0
        ],
        "waist": [
          18.5,
          19.8
        ]
      },
      {
        "size": "2-3Y",
        "label": "2-3 Years",
        "height": [
          36.0,
          39.0
        ],
        "chest": [
          21.0,
          22.0
        ],
        "waist": [
          19.8,
          20.8
        ]
      },
      {
        "size": "4-5Y",
        "label": "4-5 Years",
        "height": [
          39.5,
          44.0
        ],
        "chest": [
          22.0,
          23.5
        ],
        "waist": [
          20.8,
          22.0
        ]
      },
      {
        "size": "6-7Y",
        "label": "6-7 Years",
        "height": [
          44.5,
          49.0
        ],
        "chest": [
          23.8,
          25.5
        ],
        "waist": [
          22.0,
          23.2
        ]
      },
      {
        "size": "8-10Y",
        "label": "8-10 Years",
        "height": [
          49.5,
          55.0
        ],
        "chest": [
          26.0,
          28.5
        ],
        "waist": [
          23.5,
          25.2
        ]
      },
      {
        "size": "11-12Y",
        "label": "11-12 Years",
        "height": [
          55.5,
          60.5
        ],
        "chest": [
          29.0,
          31.5
        ],
        "waist": [
          25.5,
          27.0
        ]
      }
    ]
  },
  "footwear_adult": {
    "title": "Adult Footwear — Foot Length Guide (Inches / CM)",
    "gender": "Unisex",
    "fields": [
      "foot"
    ],
    "rows": [
      {
        "size": "UK 4",
        "label": "EU 37",
        "foot": [
          9.0,
          9.3
        ]
      },
      {
        "size": "UK 5",
        "label": "EU 38",
        "foot": [
          9.4,
          9.7
        ]
      },
      {
        "size": "UK 6",
        "label": "EU 39-40",
        "foot": [
          9.8,
          10.1
        ]
      },
      {
        "size": "UK 7",
        "label": "EU 41",
        "foot": [
          10.1,
          10.4
        ]
      },
      {
        "size": "UK 8",
        "label": "EU 42",
        "foot": [
          10.5,
          10.8
        ]
      },
      {
        "size": "UK 9",
        "label": "EU 43",
        "foot": [
          10.8,
          11.1
        ]
      },
      {
        "size": "UK 10",
        "label": "EU 44",
        "foot": [
          11.2,
          11.5
        ]
      },
      {
        "size": "UK 11",
        "label": "EU 45",
        "foot": [
          11.6,
          11.9
        ]
      }
    ]
  },
  "footwear_kids": {
    "title": "Kids Footwear — Foot Length Guide (Inches)",
    "gender": "Kids",
    "fields": [
      "foot"
    ],
    "rows": [
      {
        "size": "UK 6C",
        "label": "1-2 Yrs",
        "foot": [
          5.1,
          5.4
        ]
      },
      {
        "size": "UK 8C",
        "label": "2-3 Yrs",
        "foot": [
          5.8,
          6.1
        ]
      },
      {
        "size": "UK 10C",
        "label": "4-5 Yrs",
        "foot": [
          6.4,
          6.7
        ]
      },
      {
        "size": "UK 12C",
        "label": "6-7 Yrs",
        "foot": [
          7.1,
          7.4
        ]
      },
      {
        "size": "UK 1",
        "label": "8-9 Yrs",
        "foot": [
          7.7,
          8.0
        ]
      },
      {
        "size": "UK 3",
        "label": "10-12 Yrs",
        "foot": [
          8.4,
          8.8
        ]
      }
    ]
  },
  "one_size": {
    "title": "Accessory / One-Size Specifications",
    "gender": "Unisex",
    "fields": [],
    "rows": [
      {
        "size": "One Size",
        "label": "Standard universal fit — adjustable strap/closure where applicable"
      }
    ]
  },
  "belts": {
    "title": "Belt Waist Sizing (Inches)",
    "gender": "Unisex",
    "fields": [
      "waist"
    ],
    "rows": [
      {
        "size": "S/M",
        "label": "Waist 26-31 in",
        "waist": [
          26.0,
          31.0
        ]
      },
      {
        "size": "M/L",
        "label": "Waist 32-36 in",
        "waist": [
          32.0,
          36.0
        ]
      },
      {
        "size": "L/XL",
        "label": "Waist 37-42 in",
        "waist": [
          37.0,
          42.0
        ]
      }
    ]
  }
};
  const CATEGORIES = ["All", "Accessories", "Baby Clothing", "Bags", "Beauty & Lifestyle", "Belts", "Boys Clothing", "Dresses", "Ethnic Wear", "Footwear", "Girls Clothing", "Handbags", "Jackets", "Jeans", "Jewellery", "Kids Footwear", "Kurtis", "Partywear", "Sarees", "Schoolwear", "Shirts", "Shorts", "Skirts", "Suits", "Sunglasses", "T-Shirts", "Toddler Clothing", "Tops", "Trousers", "Watches"];
  const GENDERS = ["All", "Women", "Men", "Kids", "Unisex"];
  const AGE_GROUPS = ["All Ages", "0–12 months", "1–3 years", "4–7 years", "8–12 years", "13–17 years", "18–25 years", "26–35 years", "36–50 years", "50+ years"];
  const OCCASIONS = ["All", "Casual", "Everyday", "Festive", "Formal", "Office", "Party", "School", "Travel"];
  const MATERIALS = ["All", "13oz Cotton Denim", "18k Gold Plated", "18k Gold Vermeil", "Alloy & Soft Strap", "Belgian Linen", "Bergamot, Fig & Cedar", "Bio-Acetate", "Breathable Canvas", "Breathable Cotton", "Brushed Cotton Fleece", "Brushed Cotton Twill", "Brushed Steel", "Burnished Leather", "Canvas & Suede", "Chanderi Silk", "Chanderi Silk Cotton", "Chiffon Viscose", "Combed Cotton", "Combed Cotton Rib", "Cotton Blend Knit", "Cotton Chambray", "Cotton Denim", "Cotton Gabardine", "Cotton Linen", "Cotton Modal Rib", "Cotton Poplin", "Cotton Rich Twill", "Cotton Silk", "Cotton Velvet", "Cotton Viscose", "Cotton Viscose Stretch", "Cotton Viscose Twill", "Crepe Georgette", "Cupro Satin", "Durable Vegan Leather", "Easy-Iron Cotton Blend", "Engineered Mesh", "European Linen Blend", "Full-Grain Vegan Leather", "Handblock Cotton", "Hypoallergenic Brass", "Linen Cotton", "Linen Viscose", "Long-Staple Cotton", "Matte Satin & Chain", "Matte Vegan Calfskin", "Merino Wool Blend", "Mul Cotton", "Mulberry Silk Blend", "Organic Cotton", "Organic Cotton Fleece", "Organic Cotton Knit", "Organic Cotton Modal", "Organic Cotton Poplin", "Organic Fleece", "Organic Jersey", "Pebbled Vegan Leather", "Pique Cotton", "Plant-Based Acetate", "Premium Vegan Leather", "Pure Cotton", "Pure Cotton Oxford", "Pure Handloom Cotton", "Pure Khadi-Feel Cotton", "Satin Polyester", "Shea & Jojoba", "Silk Blend", "Silk Organza", "Soft Cotton Silk", "Soft Cotton Suede", "Soft Cotton Voile", "Soft Knit & Cushion", "Soft Mul Cotton", "Soft Vegan Suede", "Soft Viscose", "Stainless Steel & Leather", "Stretch Cotton Denim", "Stretch Cotton Twill", "Supima Cotton", "Supple Vegan Leather", "Tencel Viscose Twill", "Undyed Bull Denim", "Vegan Leather", "Virgin Wool Blend", "Vitamin C & Squalane", "Vitamin E Matte", "Water-Resistant Canvas", "Wool Blend", "Wool Blend Suiting", "Woven Cotton", "Woven Vegan Leather"];
  const BRANDS = ["All", "ÉLAN Atelier", "ÉLAN Bags", "ÉLAN Beauty", "ÉLAN Denim", "ÉLAN Essentials", "ÉLAN Footwear", "ÉLAN Heritage", "ÉLAN Jewels", "ÉLAN Leather", "ÉLAN Little", "ÉLAN Men", "ÉLAN Optics", "ÉLAN School", "ÉLAN Studio", "ÉLAN Tailoring", "ÉLAN Timepieces"];
  const LOOKBOOK = [
  {
    "id": "look-01",
    "label": "Look 01 · Sunlit Courtyard",
    "title": "Warm Linen & Sandstone",
    "image": "assets/images/lookbook-1.jpg",
    "layout": "lookbook-card--tall",
    "description": "Architectural ease shaped by Belgian flax linen, deep espresso leather and vintage oval frames.",
    "hotspots": [
      {
        "top": "48%",
        "left": "52%",
        "productId": "el-02"
      },
      {
        "top": "60%",
        "left": "66%",
        "productId": "el-19"
      }
    ],
    "products": [
      "el-02",
      "el-19",
      "el-23",
      "el-22"
    ]
  },
  {
    "id": "look-02",
    "label": "Look 02 · Noir Portrait",
    "title": "Architectural Tailoring",
    "image": "assets/images/lookbook-2.jpg",
    "layout": "lookbook-card--wide",
    "description": "Double-breasted obsidian virgin wool suiting balanced with brushed brass cuffs and minimal noir leather.",
    "hotspots": [
      {
        "top": "52%",
        "left": "52%",
        "productId": "el-10"
      },
      {
        "top": "76%",
        "left": "44%",
        "productId": "el-20"
      }
    ],
    "products": [
      "el-10",
      "el-16",
      "el-20",
      "el-22"
    ]
  },
  {
    "id": "look-03",
    "label": "Look 03 · Modern Heritage",
    "title": "Contemporary Fusion",
    "image": "assets/images/cat-fusion.jpg",
    "layout": "lookbook-card--half",
    "description": "Minimalist ivory chanderi draped with modern restraint for intimate celebrations and cultural evenings.",
    "hotspots": [
      {
        "top": "46%",
        "left": "50%",
        "productId": "el-17"
      }
    ],
    "products": [
      "el-17",
      "el-22",
      "el-25",
      "el-59"
    ]
  },
  {
    "id": "look-04",
    "label": "Look 04 · Studio Minimalism",
    "title": "Ivory & Travertine",
    "image": "assets/banners/hero-campaign.jpg",
    "layout": "lookbook-card--feature",
    "description": "Warm sunlit minimalism: sculpted ivory linen trench layered over fluid silk and tailored cream trousers.",
    "hotspots": [
      {
        "top": "44%",
        "left": "72%",
        "productId": "el-09"
      },
      {
        "top": "68%",
        "left": "71%",
        "productId": "el-15"
      }
    ],
    "products": [
      "el-09",
      "el-07",
      "el-15",
      "el-22"
    ]
  }
];
  const PRODUCTS = [
  {
    "id": "el-01",
    "name": "Soren Bias-Cut Silk Midi Dress",
    "brand": "ÉLAN Atelier",
    "category": "Dresses",
    "subcategory": "Midi Dress",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 5490,
    "compareAt": 6490,
    "discount": 15,
    "colors": [
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Mulberry Silk Blend",
    "occasion": "Party",
    "images": [
      "assets/images/prod-slip-dress.jpg",
      "assets/images/angles/prod-slip-dress__fit.jpg",
      "assets/images/angles/prod-slip-dress__detail.jpg",
      "assets/images/angles/prod-slip-dress__drape.jpg",
      "assets/images/cat-dress-edit.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Fluid true bias-cut midi dress in luminous silk blend with cowl neckline and thin adjustable straps.",
    "details": [
      "Mulberry silk-viscose blend",
      "Bias-cut ankle flare",
      "Invisible back zip",
      "Model 5'8\" wears S"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "dress",
      "silk",
      "party",
      "evening",
      "minimalist",
      "wedding"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 98,
    "completeLook": [
      "el-20",
      "el-22",
      "el-59"
    ]
  },
  {
    "id": "el-02",
    "name": "Aurelia Belted Linen Shirt Dress",
    "brand": "ÉLAN Studio",
    "category": "Dresses",
    "subcategory": "Shirt Dress",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 4290,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Camel",
        "hex": "#B98D63"
      },
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Belgian Linen",
    "occasion": "Everyday",
    "images": [
      "assets/images/prod-linen-dress.jpg",
      "assets/images/angles/prod-linen-dress__fit.jpg",
      "assets/images/angles/prod-linen-dress__detail.jpg",
      "assets/images/angles/prod-linen-dress__drape.jpg",
      "assets/images/lookbook-1.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Pre-washed European flax linen shirt dress with cinching sash belt and concealed horn buttons.",
    "details": [
      "100% flax linen, 185 GSM",
      "Removable self-tie belt",
      "Side seam pockets",
      "Mid-calf length"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "dress",
      "linen",
      "summer",
      "casual",
      "office",
      "breathable"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 94,
    "completeLook": [
      "el-19",
      "el-23",
      "el-59"
    ]
  },
  {
    "id": "el-03",
    "name": "Noir Draped Knit Column Dress",
    "brand": "ÉLAN Atelier",
    "category": "Dresses",
    "subcategory": "Column Dress",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 3890,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Taupe",
        "hex": "#9B8977"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "material": "Organic Cotton Modal",
    "occasion": "Office",
    "images": [
      "assets/images/prod-black-dress.jpg",
      "assets/images/angles/prod-black-dress__fit.jpg",
      "assets/images/angles/prod-black-dress__detail.jpg",
      "assets/images/angles/prod-black-dress__drape.jpg",
      "assets/images/catalog/w-dress-evening.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Sculpted fine-gauge rib column dress engineered to hold its clean line from desk to evening.",
    "details": [
      "Organic cotton-modal rib",
      "Boat neckline",
      "Back walking vent",
      "Cold gentle wash"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "dress",
      "black",
      "knit",
      "minimalist",
      "workwear",
      "party"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 89,
    "completeLook": [
      "el-20",
      "el-24",
      "el-60"
    ]
  },
  {
    "id": "el-04",
    "name": "Lia Pleated Poplin Sundress",
    "brand": "ÉLAN Essentials",
    "category": "Dresses",
    "subcategory": "Sundress",
    "gender": "Women",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years"
    ],
    "price": 3490,
    "compareAt": 4190,
    "discount": 17,
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "material": "Organic Cotton Poplin",
    "occasion": "Travel",
    "images": [
      "assets/images/catalog/w-dress-boho.jpg",
      "assets/images/angles/w-dress-boho__fit.jpg",
      "assets/images/angles/w-dress-boho__detail.jpg",
      "assets/images/angles/w-dress-boho__drape.jpg",
      "assets/images/catalog/w-dress-floral.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Crisp organic cotton poplin sundress with soft box pleating, architectural straps and deep pockets.",
    "details": [
      "GOTS organic cotton",
      "Smocked back panel",
      "Hidden hip pockets",
      "Lined in cotton voile"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "dress",
      "cotton",
      "summer",
      "casual",
      "vacation",
      "floral"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 82,
    "completeLook": [
      "el-21",
      "el-23",
      "el-59"
    ]
  },
  {
    "id": "el-05",
    "name": "Veda Sculpted Ribbed Tank",
    "brand": "ÉLAN Essentials",
    "category": "Tops",
    "subcategory": "Tank Top",
    "gender": "Women",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 449,
    "compareAt": 599,
    "discount": 25,
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Combed Cotton Rib",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/w-top-minimal.jpg",
      "assets/images/angles/w-top-minimal__fit.jpg",
      "assets/images/angles/w-top-minimal__detail.jpg",
      "assets/images/angles/w-top-minimal__drape.jpg",
      "assets/images/prod-knit-top.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Everyday heavyweight cotton rib tank with elongated armholes and high neckline built to layer.",
    "details": [
      "95% organic cotton, 5% elastane",
      "260 GSM opaque jersey",
      "Bound neckline",
      "Machine washable"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "top",
      "tank",
      "basic",
      "under 500",
      "budget",
      "summer",
      "minimalist"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 95,
    "completeLook": [
      "el-11",
      "el-09",
      "el-22"
    ]
  },
  {
    "id": "el-06",
    "name": "Clara Oatmeal Merino Sweater",
    "brand": "ÉLAN Studio",
    "category": "Tops",
    "subcategory": "Knit Sweater",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 2690,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      },
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Merino Wool Blend",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/w-sweater-knit.jpg",
      "assets/images/angles/w-sweater-knit__fit.jpg",
      "assets/images/angles/w-sweater-knit__detail.jpg",
      "assets/images/angles/w-sweater-knit__drape.jpg",
      "assets/images/prod-knit-top.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Soft mid-weight merino knit with dropped shoulders and ribbed cuffs for effortless year-round warmth.",
    "details": [
      "Fine merino-cotton blend",
      "Relaxed boxy drape",
      "Tubular mock-neck",
      "Hand wash cool"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "sweater",
      "knit",
      "winter",
      "casual",
      "office",
      "comfortable"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 91,
    "completeLook": [
      "el-11",
      "el-24",
      "el-20"
    ]
  },
  {
    "id": "el-07",
    "name": "Sana Draped Satin Cami Top",
    "brand": "ÉLAN Studio",
    "category": "Tops",
    "subcategory": "Camisole",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years"
    ],
    "price": 1290,
    "compareAt": 1590,
    "discount": 19,
    "colors": [
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      },
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "material": "Cupro Satin",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/w-blouse-linen.jpg",
      "assets/images/angles/w-blouse-linen__fit.jpg",
      "assets/images/angles/w-blouse-linen__detail.jpg",
      "assets/images/angles/w-blouse-linen__drape.jpg",
      "assets/images/prod-slip-dress.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Fluid low-lustre satin camisole finished with delicate bias binding and soft front cowl drape.",
    "details": [
      "Matte-sheen cupro satin",
      "Adjustable rouleau straps",
      "Curved hem",
      "Party or desk layering"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "top",
      "satin",
      "party",
      "evening",
      "blouse",
      "under 1500"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 80,
    "completeLook": [
      "el-14",
      "el-20",
      "el-22"
    ]
  },
  {
    "id": "el-08",
    "name": "Celine Oversized Poplin Shirt",
    "brand": "ÉLAN Studio",
    "category": "Shirts",
    "subcategory": "Poplin Shirt",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1790,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Sky Blue",
        "hex": "#99B3C7"
      },
      {
        "name": "Camel",
        "hex": "#B98D63"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Cotton Poplin",
    "occasion": "Office",
    "images": [
      "assets/images/prod-poplin-shirt.jpg",
      "assets/images/angles/prod-poplin-shirt__fit.jpg",
      "assets/images/angles/prod-poplin-shirt__detail.jpg",
      "assets/images/angles/prod-poplin-shirt__drape.jpg",
      "assets/images/catalog/w-blouse-linen.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Architectural oversized shirt tailored in crisp long-staple cotton poplin with pearl buttons.",
    "details": [
      "100% long-staple cotton",
      "Dropped shoulder",
      "Mother-of-pearl buttons",
      "Wide single cuffs"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shirt",
      "poplin",
      "white",
      "office",
      "formal",
      "under 2000"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 96,
    "completeLook": [
      "el-14",
      "el-20",
      "el-22"
    ]
  },
  {
    "id": "el-09",
    "name": "Marais Relaxed Linen Blazer",
    "brand": "ÉLAN Atelier",
    "category": "Shirts",
    "subcategory": "Blazer",
    "gender": "Women",
    "ageGroups": [
      "26–35 years",
      "36–50 years",
      "50+ years",
      "18–25 years"
    ],
    "price": 4990,
    "compareAt": 5990,
    "discount": 17,
    "colors": [
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Linen Viscose",
    "occasion": "Office",
    "images": [
      "assets/images/cat-essentials.jpg",
      "assets/images/angles/cat-essentials__fit.jpg",
      "assets/images/angles/cat-essentials__detail.jpg",
      "assets/images/angles/cat-essentials__drape.jpg",
      "assets/images/catalog/w-coat-beige.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Softly structured single-breasted blazer with gentle shoulder roll and breathable cupro half-lining.",
    "details": [
      "60% linen, 40% viscose",
      "Half-canvas lapel",
      "Flap pockets",
      "Relaxed tailored fit"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "blazer",
      "jacket",
      "linen",
      "office",
      "formal",
      "minimalist"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 93,
    "completeLook": [
      "el-05",
      "el-15",
      "el-19"
    ]
  },
  {
    "id": "el-10",
    "name": "Atelier Double-Breasted Wool Jacket",
    "brand": "ÉLAN Atelier",
    "category": "Shirts",
    "subcategory": "Tailored Jacket",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 6990,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "material": "Virgin Wool Blend",
    "occasion": "Party",
    "images": [
      "assets/banners/editorial-dark.jpg",
      "assets/images/angles/editorial-dark__fit.jpg",
      "assets/images/angles/editorial-dark__detail.jpg",
      "assets/images/angles/editorial-dark__drape.jpg",
      "assets/images/lookbook-2.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Signature evening-to-boardroom tailored jacket with peaked lapels and brushed gold cuff buttons.",
    "details": [
      "Italian wool suiting blend",
      "Double-breasted front",
      "Brushed brass buttons",
      "Full satin lining"
    ],
    "stockStatus": "Low Stock",
    "tags": [
      "jacket",
      "blazer",
      "black",
      "wool",
      "formal",
      "party",
      "premium"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 88,
    "completeLook": [
      "el-16",
      "el-20",
      "el-22"
    ]
  },
  {
    "id": "el-11",
    "name": "Jolie Wide-Leg Vintage Jeans",
    "brand": "ÉLAN Denim",
    "category": "Jeans",
    "subcategory": "Wide-Leg Jeans",
    "gender": "Women",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 1890,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Indigo",
        "hex": "#425B78"
      },
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      }
    ],
    "sizes": [
      "26",
      "28",
      "30",
      "32",
      "34"
    ],
    "material": "13oz Cotton Denim",
    "occasion": "Casual",
    "images": [
      "assets/images/cat-denim.jpg",
      "assets/images/angles/cat-denim__fit.jpg",
      "assets/images/angles/cat-denim__detail.jpg",
      "assets/images/angles/cat-denim__drape.jpg",
      "assets/images/catalog/w-jeans-denim.jpg"
    ],
    "sizeChartKey": "denim_waist",
    "description": "High-waisted wide-leg column jeans cut from vintage-washed organic rigid cotton denim.",
    "details": [
      "100% organic cotton denim",
      "High rise, wide leg",
      "Antique brass hardware",
      "31.5\" full inseam"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "jeans",
      "denim",
      "wide-leg",
      "casual",
      "college",
      "under 2000"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 97,
    "completeLook": [
      "el-05",
      "el-24",
      "el-19"
    ]
  },
  {
    "id": "el-12",
    "name": "Riva Straight-Cut Selvedge Denim",
    "brand": "ÉLAN Denim",
    "category": "Jeans",
    "subcategory": "Straight Jeans",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1690,
    "compareAt": 2190,
    "discount": 23,
    "colors": [
      {
        "name": "Indigo",
        "hex": "#425B78"
      },
      {
        "name": "Heather Grey",
        "hex": "#9A9C9E"
      }
    ],
    "sizes": [
      "26",
      "28",
      "30",
      "32",
      "34"
    ],
    "material": "Stretch Cotton Denim",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/w-jeans-denim.jpg",
      "assets/images/angles/w-jeans-denim__fit.jpg",
      "assets/images/angles/w-jeans-denim__detail.jpg",
      "assets/images/angles/w-jeans-denim__drape.jpg",
      "assets/images/prod-denim-jeans.jpg"
    ],
    "sizeChartKey": "denim_waist",
    "description": "Classic straight ankle jeans with subtle enzyme wash and 1% comfort stretch for all-day ease.",
    "details": [
      "99% cotton, 1% elastane",
      "Mid-high natural waist",
      "Five-pocket styling",
      "28.5\" ankle inseam"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "jeans",
      "denim",
      "straight",
      "everyday",
      "comfortable"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 85,
    "completeLook": [
      "el-08",
      "el-24",
      "el-60"
    ]
  },
  {
    "id": "el-13",
    "name": "Camille Ecru Carpenter Jeans",
    "brand": "ÉLAN Denim",
    "category": "Jeans",
    "subcategory": "Twill Jeans",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years"
    ],
    "price": 1990,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      }
    ],
    "sizes": [
      "26",
      "28",
      "30",
      "32"
    ],
    "material": "Undyed Bull Denim",
    "occasion": "Casual",
    "images": [
      "assets/images/prod-linen-rack.jpg",
      "assets/images/angles/prod-linen-rack__fit.jpg",
      "assets/images/angles/prod-linen-rack__detail.jpg",
      "assets/images/angles/prod-linen-rack__drape.jpg",
      "assets/images/prod-denim-jeans.jpg"
    ],
    "sizeChartKey": "denim_waist",
    "description": "Warm undyed cotton twill jeans with subtle carpenter seam detailing and clean relaxed leg.",
    "details": [
      "100% undyed cotton",
      "Natural flecked weave",
      "Concealed zip fly",
      "Relaxed through thigh"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "jeans",
      "ecru",
      "white",
      "casual",
      "minimalist"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 79,
    "completeLook": [
      "el-05",
      "el-09",
      "el-19"
    ]
  },
  {
    "id": "el-14",
    "name": "Solange Pleated Wide Trousers",
    "brand": "ÉLAN Studio",
    "category": "Trousers",
    "subcategory": "Wide-Leg Trousers",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1890,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Chocolate",
        "hex": "#4B362A"
      },
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      },
      {
        "name": "Charcoal",
        "hex": "#323232"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Tencel Viscose Twill",
    "occasion": "Office",
    "images": [
      "assets/images/catalog/w-trouser-cream.jpg",
      "assets/images/angles/w-trouser-cream__fit.jpg",
      "assets/images/angles/w-trouser-cream__detail.jpg",
      "assets/images/angles/w-trouser-cream__drape.jpg",
      "assets/images/prod-trousers-cream.jpg"
    ],
    "sizeChartKey": "women_bottoms",
    "description": "Double-pleated fluid tailored trousers with extended waistband designed for graceful all-day movement.",
    "details": [
      "Crease-resistant twill",
      "Double forward pleats",
      "Slant side pockets",
      "Comfortable relaxed rise"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "trousers",
      "pants",
      "comfortable",
      "office",
      "50+",
      "formal",
      "under 2000"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 95,
    "completeLook": [
      "el-08",
      "el-20",
      "el-24"
    ]
  },
  {
    "id": "el-15",
    "name": "Palazzo Fluid Linen Trousers",
    "brand": "ÉLAN Essentials",
    "category": "Trousers",
    "subcategory": "Linen Trousers",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1290,
    "compareAt": 1590,
    "discount": 19,
    "colors": [
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Taupe",
        "hex": "#9B8977"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Linen Cotton",
    "occasion": "Everyday",
    "images": [
      "assets/images/prod-trousers-cream.jpg",
      "assets/images/angles/prod-trousers-cream__fit.jpg",
      "assets/images/angles/prod-trousers-cream__detail.jpg",
      "assets/images/angles/prod-trousers-cream__drape.jpg",
      "assets/images/cat-essentials.jpg"
    ],
    "sizeChartKey": "women_bottoms",
    "description": "Airy wide-leg trousers with clean tailored front and hidden elasticated back waist for mature & everyday comfort.",
    "details": [
      "Linen-cotton breathable weave",
      "Hidden elastic rear waist",
      "Deep side pockets",
      "Ideal for 50+ comfort & travel"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "trousers",
      "linen",
      "comfortable",
      "50+",
      "adults over 50",
      "summer",
      "under 1500"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 84,
    "completeLook": [
      "el-05",
      "el-23",
      "el-59"
    ]
  },
  {
    "id": "el-16",
    "name": "Verona Cigarette Tailored Pants",
    "brand": "ÉLAN Studio",
    "category": "Trousers",
    "subcategory": "Ankle Pants",
    "gender": "Women",
    "ageGroups": [
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1790,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Cotton Viscose Stretch",
    "occasion": "Office",
    "images": [
      "assets/images/catalog/w-dress-evening.jpg",
      "assets/images/angles/w-dress-evening__fit.jpg",
      "assets/images/angles/w-dress-evening__detail.jpg",
      "assets/images/angles/w-dress-evening__drape.jpg",
      "assets/images/prod-black-dress.jpg"
    ],
    "sizeChartKey": "women_bottoms",
    "description": "Slim-tapered ankle trousers with tiny hem slits and forgiving stretch twill for effortless weekday rotation.",
    "details": [
      "Compact cotton-viscose stretch",
      "Ankle length with 1.5\" slit",
      "Hook-and-bar clasp",
      "Machine wash cold"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "trousers",
      "black",
      "office",
      "formal",
      "comfortable"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 77,
    "completeLook": [
      "el-10",
      "el-08",
      "el-20"
    ]
  },
  {
    "id": "el-17",
    "name": "Zoya Chanderi Kurta Co-ord Set",
    "brand": "ÉLAN Heritage",
    "category": "Ethnic Wear",
    "subcategory": "Kurta Set",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 3990,
    "compareAt": 4890,
    "discount": 18,
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Chanderi Silk Cotton",
    "occasion": "Festive",
    "images": [
      "assets/images/cat-fusion.jpg",
      "assets/images/angles/cat-fusion__fit.jpg",
      "assets/images/angles/cat-fusion__detail.jpg",
      "assets/images/angles/cat-fusion__drape.jpg",
      "assets/images/prod-kurta-set.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Contemporary Indian fusion 3-piece ivory chanderi kurta with tonal threadwork, palazzo and organza stole.",
    "details": [
      "3-piece kurta, palazzo & stole",
      "Fine tonal resham work",
      "Soft mulmul lining",
      "Jaipur artisan-crafted"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "kurta",
      "kurti",
      "ethnic",
      "festive",
      "wedding",
      "indian fusion",
      "party"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 96,
    "completeLook": [
      "el-22",
      "el-21",
      "el-59"
    ]
  },
  {
    "id": "el-18",
    "name": "Meera Handloom Draped Anarkali",
    "brand": "ÉLAN Heritage",
    "category": "Ethnic Wear",
    "subcategory": "Anarkali",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 4890,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Chanderi Silk",
    "occasion": "Festive",
    "images": [
      "assets/images/catalog/e-saree-2.jpg",
      "assets/images/angles/e-saree-2__fit.jpg",
      "assets/images/angles/e-saree-2__detail.jpg",
      "assets/images/angles/e-saree-2__drape.jpg",
      "assets/images/cat-fusion.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "12-panel architectural anarkali silhouette finished with whisper-thin zari piping and sweeping drape.",
    "details": [
      "Chanderi silk-cotton blend",
      "12-panel flared cut",
      "Side zip & pockets",
      "Dry clean only"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "anarkali",
      "ethnic",
      "festive",
      "wedding",
      "party",
      "indian"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 87,
    "completeLook": [
      "el-22",
      "el-21",
      "el-23"
    ]
  },
  {
    "id": "el-19",
    "name": "Kora Structured Leather Tote",
    "brand": "ÉLAN Leather",
    "category": "Handbags",
    "subcategory": "Tote Bag",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 2890,
    "compareAt": 3490,
    "discount": 17,
    "colors": [
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      },
      {
        "name": "Cognac Tan",
        "hex": "#A4714A"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Pebbled Vegan Leather",
    "occasion": "Office",
    "images": [
      "assets/images/catalog/bag-tote-brown.jpg",
      "assets/images/angles/bag-tote-brown__fit.jpg",
      "assets/images/angles/bag-tote-brown__detail.jpg",
      "assets/images/angles/bag-tote-brown__drape.jpg",
      "assets/images/prod-tote-bag.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Architectural everyday tote with rolled handles, magnetic closure and padded compartment for a 14\" laptop.",
    "details": [
      "Full-grain vegan leather",
      "38 × 29 × 13 cm",
      "Suede-lined laptop sleeve",
      "Brass protective studs"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "bag",
      "handbag",
      "tote",
      "office",
      "leather",
      "work"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 92,
    "completeLook": [
      "el-02",
      "el-09",
      "el-23"
    ]
  },
  {
    "id": "el-20",
    "name": "Sora Sculptural Shoulder Bag",
    "brand": "ÉLAN Leather",
    "category": "Handbags",
    "subcategory": "Shoulder Bag",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 1890,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Matte Vegan Calfskin",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/bag-handbag-black.jpg",
      "assets/images/angles/bag-handbag-black__fit.jpg",
      "assets/images/angles/bag-handbag-black__detail.jpg",
      "assets/images/angles/bag-handbag-black__drape.jpg",
      "assets/images/prod-noir-bag.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Sleek crescent shoulder bag with clean curved seams and adjustable strap for day-to-night elegance.",
    "details": [
      "Matte vegan calf leather",
      "27 × 15 × 7 cm",
      "Concealed clasp strap",
      "Dust bag included"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "bag",
      "handbag",
      "black",
      "party",
      "under 2000",
      "minimalist"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 93,
    "completeLook": [
      "el-01",
      "el-14",
      "el-22"
    ]
  },
  {
    "id": "el-21",
    "name": "Nori Woven Crossbody Clutch",
    "brand": "ÉLAN Leather",
    "category": "Handbags",
    "subcategory": "Crossbody Bag",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1490,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Woven Vegan Leather",
    "occasion": "Travel",
    "images": [
      "assets/images/catalog/bag-crossbody.jpg",
      "assets/images/angles/bag-crossbody__fit.jpg",
      "assets/images/angles/bag-crossbody__detail.jpg",
      "assets/images/angles/bag-crossbody__drape.jpg",
      "assets/images/catalog/bag-shoulder.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Lightweight crossbody clutch trimmed with smooth tonal piping for weddings and weekend getaways.",
    "details": [
      "Woven textured exterior",
      "Cotton herringbone lining",
      "Magnetic flap",
      "Detachable strap"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "bag",
      "clutch",
      "crossbody",
      "travel",
      "under 1500"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 76,
    "completeLook": [
      "el-04",
      "el-17",
      "el-23"
    ]
  },
  {
    "id": "el-22",
    "name": "Lumière Sculptural Gold Hoops",
    "brand": "ÉLAN Jewels",
    "category": "Accessories",
    "subcategory": "Earrings",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 399,
    "compareAt": 499,
    "discount": 20,
    "colors": [
      {
        "name": "18k Gold",
        "hex": "#C8A35A"
      },
      {
        "name": "Silver",
        "hex": "#C2C4C6"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "18k Gold Vermeil",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/a-hoops-gold.jpg",
      "assets/images/angles/a-hoops-gold__fit.jpg",
      "assets/images/angles/a-hoops-gold__detail.jpg",
      "assets/images/angles/a-hoops-gold__drape.jpg",
      "assets/images/catalog/a-jewel-earrings.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Featherlight hollow-cast teardrop hoops plated in anti-tarnish 18k gold over hypoallergenic brass.",
    "details": [
      "2.5 micron gold plating",
      "Nickel-free titanium posts",
      "3.8g featherlight",
      "Linen pouch included"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "jewellery",
      "jewelry",
      "earrings",
      "gold",
      "under 499",
      "under 500",
      "budget",
      "gift"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 94,
    "completeLook": [
      "el-01",
      "el-17",
      "el-23"
    ]
  },
  {
    "id": "el-23",
    "name": "Solstice Oval Acetate Sunglasses",
    "brand": "ÉLAN Optics",
    "category": "Sunglasses",
    "subcategory": "Sunglasses",
    "gender": "Unisex",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 899,
    "compareAt": 1199,
    "discount": 25,
    "colors": [
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Plant-Based Acetate",
    "occasion": "Travel",
    "images": [
      "assets/images/catalog/a-sunglasses-1.jpg",
      "assets/images/angles/a-sunglasses-1__fit.jpg",
      "assets/images/angles/a-sunglasses-1__detail.jpg",
      "assets/images/angles/a-sunglasses-1__drape.jpg",
      "assets/images/catalog/a-sunglasses-2.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Slim vintage oval frames milled from Italian cellulose acetate with crisp polarized UV400 lenses.",
    "details": [
      "UV400 polarized lenses",
      "Biodegradable acetate",
      "Five-barrel hinges",
      "Includes sand case"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "sunglasses",
      "accessories",
      "summer",
      "travel",
      "under 999",
      "unisex"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 86,
    "completeLook": [
      "el-02",
      "el-19",
      "el-22"
    ]
  },
  {
    "id": "el-24",
    "name": "Vesper Brass Buckle Leather Belt",
    "brand": "ÉLAN Leather",
    "category": "Belts",
    "subcategory": "Belt",
    "gender": "Unisex",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 490,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Cognac Tan",
        "hex": "#A4714A"
      }
    ],
    "sizes": [
      "S/M",
      "M/L",
      "L/XL"
    ],
    "material": "Vegan Leather",
    "occasion": "Office",
    "images": [
      "assets/images/prod-belt-detail.jpg",
      "assets/images/angles/prod-belt-detail__fit.jpg",
      "assets/images/angles/prod-belt-detail__detail.jpg",
      "assets/images/angles/prod-belt-detail__drape.jpg",
      "assets/images/catalog/a-wallet-leather.jpg"
    ],
    "sizeChartKey": "belts",
    "description": "Refined 28mm belt finished with a softly squared brushed-brass buckle that elevates denim and tailoring.",
    "details": [
      "28mm versatile strap",
      "Brushed solid-brass buckle",
      "7 sizing holes",
      "Unisex classic cut"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "belt",
      "leather",
      "accessories",
      "under 499",
      "under 500",
      "formal",
      "unisex"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 90,
    "completeLook": [
      "el-11",
      "el-14",
      "el-06"
    ]
  },
  {
    "id": "el-25",
    "name": "Anya Ivory Organza Dupatta Cape",
    "brand": "ÉLAN Heritage",
    "category": "Ethnic Wear",
    "subcategory": "Dupatta",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 990,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Silk Organza",
    "occasion": "Festive",
    "images": [
      "assets/images/prod-dupatta-detail.jpg",
      "assets/images/angles/prod-dupatta-detail__fit.jpg",
      "assets/images/angles/prod-dupatta-detail__detail.jpg",
      "assets/images/angles/prod-dupatta-detail__drape.jpg",
      "assets/images/cat-fusion.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Sheer hand-edged silk-organza drape designed to elevate slip dresses and co-ords for festive evenings.",
    "details": [
      "Pure silk-organza",
      "Scalloped rolled edge",
      "Subtle corner motif",
      "One-size drape"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "dupatta",
      "organza",
      "ethnic",
      "festive",
      "under 999",
      "wedding"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 81,
    "completeLook": [
      "el-17",
      "el-22",
      "el-21"
    ]
  },
  {
    "id": "el-26",
    "name": "Kashi Handloom Cotton Saree",
    "brand": "ÉLAN Heritage",
    "category": "Sarees",
    "subcategory": "Cotton Saree",
    "gender": "Women",
    "ageGroups": [
      "26–35 years",
      "36–50 years",
      "50+ years",
      "18–25 years"
    ],
    "price": 1690,
    "compareAt": 2190,
    "discount": 23,
    "colors": [
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Wine",
        "hex": "#6B2D38"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Pure Handloom Cotton",
    "occasion": "Festive",
    "images": [
      "assets/images/catalog/e-saree-1.jpg",
      "assets/images/angles/e-saree-1__fit.jpg",
      "assets/images/angles/e-saree-1__detail.jpg",
      "assets/images/angles/e-saree-1__drape.jpg",
      "assets/images/cat-fusion.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Breathable handloom cotton saree featuring woven zari borders and a generous 5.5m drape with unstitched blouse.",
    "details": [
      "100% breathable cotton",
      "5.5m saree + 0.8m blouse",
      "Woven temple border",
      "Comfortable for all ages & 50+"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "saree",
      "cotton",
      "ethnic",
      "under 2000",
      "50+",
      "festive",
      "traditional",
      "handloom"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 93,
    "completeLook": [
      "el-22",
      "el-21",
      "el-59"
    ]
  },
  {
    "id": "el-27",
    "name": "Banarasi Tissue Silk Saree",
    "brand": "ÉLAN Heritage",
    "category": "Sarees",
    "subcategory": "Silk Saree",
    "gender": "Women",
    "ageGroups": [
      "26–35 years",
      "36–50 years",
      "50+ years",
      "18–25 years"
    ],
    "price": 3990,
    "compareAt": 4990,
    "discount": 20,
    "colors": [
      {
        "name": "Wine",
        "hex": "#6B2D38"
      },
      {
        "name": "18k Gold",
        "hex": "#C8A35A"
      },
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Silk Blend",
    "occasion": "Festive",
    "images": [
      "assets/images/catalog/e-saree-1.jpg",
      "assets/images/angles/e-saree-1__fit.jpg",
      "assets/images/angles/e-saree-1__detail.jpg",
      "assets/images/angles/e-saree-1__drape.jpg",
      "assets/images/catalog/e-saree-2.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Luminous woven saree crafted with subtle antique gold zari motif across the pallu for weddings and festivities.",
    "details": [
      "Chanderi-Banarasi weave",
      "Contrast woven border",
      "Includes blouse piece",
      "Dry clean only"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "saree",
      "silk",
      "wedding",
      "festive",
      "party",
      "premium"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 86,
    "completeLook": [
      "el-66",
      "el-21",
      "el-59"
    ]
  },
  {
    "id": "el-28",
    "name": "Aara Mul Cotton Daily Saree",
    "brand": "ÉLAN Heritage",
    "category": "Sarees",
    "subcategory": "Daily Saree",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1190,
    "compareAt": 1490,
    "discount": 20,
    "colors": [
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      },
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      },
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Soft Mul Cotton",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/e-saree-2.jpg",
      "assets/images/angles/e-saree-2__fit.jpg",
      "assets/images/angles/e-saree-2__detail.jpg",
      "assets/images/angles/e-saree-2__drape.jpg",
      "assets/images/prod-dupatta-detail.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Featherlight breathable mul cotton saree made for effortless everyday drape and warm Indian summers.",
    "details": [
      "100% soft mul cotton",
      "Minimalist woven selvedge",
      "Easy pleat retention",
      "Ideal under ₹1,500 & 50+"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "saree",
      "cotton",
      "everyday",
      "under 1500",
      "50+",
      "lightweight",
      "summer"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 90,
    "completeLook": [
      "el-22",
      "el-60",
      "el-19"
    ]
  },
  {
    "id": "el-29",
    "name": "Ira Block-Print Cotton Kurti",
    "brand": "ÉLAN Heritage",
    "category": "Kurtis",
    "subcategory": "Straight Kurti",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 499,
    "compareAt": 699,
    "discount": 29,
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      },
      {
        "name": "Sky Blue",
        "hex": "#99B3C7"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Pure Cotton",
    "occasion": "Everyday",
    "images": [
      "assets/images/prod-kurta-set.jpg",
      "assets/images/angles/prod-kurta-set__fit.jpg",
      "assets/images/angles/prod-kurta-set__detail.jpg",
      "assets/images/angles/prod-kurta-set__drape.jpg",
      "assets/images/cat-fusion.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Hand-feel breathable straight cotton kurti with notch neckline and subtle side slits for office and home.",
    "details": [
      "100% breathable cotton",
      "3/4 cuffed sleeves",
      "Side pockets",
      "Easy daily machine wash"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "kurti",
      "kurta",
      "cotton",
      "under 500",
      "under 499",
      "budget",
      "office",
      "50+"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 95,
    "completeLook": [
      "el-15",
      "el-22",
      "el-60"
    ]
  },
  {
    "id": "el-30",
    "name": "Nila Embroidered Pastel Kurti",
    "brand": "ÉLAN Heritage",
    "category": "Kurtis",
    "subcategory": "Festive Kurti",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 899,
    "compareAt": 1199,
    "discount": 25,
    "colors": [
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      },
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Cotton Viscose",
    "occasion": "Festive",
    "images": [
      "assets/images/catalog/e-saree-2.jpg",
      "assets/images/angles/e-saree-2__fit.jpg",
      "assets/images/angles/e-saree-2__detail.jpg",
      "assets/images/angles/e-saree-2__drape.jpg",
      "assets/images/prod-kurta-set.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Delicate tone-on-tone yoke embroidery brings understated festive elegance to this airy A-line kurti.",
    "details": [
      "Soft cotton-viscose blend",
      "Tonal neckline threadwork",
      "Breathable inner lining",
      "Pairs with palazzos or jeans"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "kurti",
      "kurta",
      "festive",
      "under 999",
      "ethnic",
      "comfortable"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 84,
    "completeLook": [
      "el-15",
      "el-25",
      "el-22"
    ]
  },
  {
    "id": "el-31",
    "name": "Maya Everyday Cotton Kurti",
    "brand": "ÉLAN Essentials",
    "category": "Kurtis",
    "subcategory": "Tunic Kurti",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 399,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Wine",
        "hex": "#6B2D38"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Breathable Cotton",
    "occasion": "Everyday",
    "images": [
      "assets/images/prod-linen-rack.jpg",
      "assets/images/angles/prod-linen-rack__fit.jpg",
      "assets/images/angles/prod-linen-rack__detail.jpg",
      "assets/images/angles/prod-linen-rack__drape.jpg",
      "assets/images/prod-kurta-set.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Soft relaxed-fit tunic kurti in breathable dyed cotton—built for everyday comfort under ₹499.",
    "details": [
      "100% soft cotton",
      "Comfortable relaxed cut",
      "Hip-grazing length",
      "Under ₹499 essential"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "kurti",
      "cotton",
      "under 499",
      "under 500",
      "budget",
      "everyday",
      "50+"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 88,
    "completeLook": [
      "el-15",
      "el-60",
      "el-24"
    ]
  },
  {
    "id": "el-32",
    "name": "Elena Pleated Midi Skirt",
    "brand": "ÉLAN Studio",
    "category": "Skirts",
    "subcategory": "Midi Skirt",
    "gender": "Women",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 1390,
    "compareAt": 1690,
    "discount": 18,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      },
      {
        "name": "Wine",
        "hex": "#6B2D38"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Crepe Georgette",
    "occasion": "Office",
    "images": [
      "assets/images/catalog/w-skirt-midi.jpg",
      "assets/images/angles/w-skirt-midi__fit.jpg",
      "assets/images/angles/w-skirt-midi__detail.jpg",
      "assets/images/angles/w-skirt-midi__drape.jpg",
      "assets/images/prod-slip-dress.jpg"
    ],
    "sizeChartKey": "women_bottoms",
    "description": "Knife-pleated A-line skirt with soft elasticated waist that moves effortlessly from work to dinner.",
    "details": [
      "Fluid matte crepe",
      "Concealed waist elastic",
      "Mid-calf length",
      "Full lightweight lining"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "skirt",
      "pleated",
      "black",
      "office",
      "party",
      "under 1500"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 87,
    "completeLook": [
      "el-05",
      "el-08",
      "el-59"
    ]
  },
  {
    "id": "el-33",
    "name": "Tia Ribbed Knit Pencil Skirt",
    "brand": "ÉLAN Studio",
    "category": "Skirts",
    "subcategory": "Knit Skirt",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years"
    ],
    "price": 990,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "material": "Cotton Modal Rib",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/w-skirt-midi.jpg",
      "assets/images/angles/w-skirt-midi__fit.jpg",
      "assets/images/angles/w-skirt-midi__detail.jpg",
      "assets/images/angles/w-skirt-midi__drape.jpg",
      "assets/images/prod-black-dress.jpg"
    ],
    "sizeChartKey": "women_bottoms",
    "description": "Streamlined stretch rib skirt with back walking slit designed for effortless minimalist styling.",
    "details": [
      "Compact cotton rib",
      "Mid-rise comfort band",
      "Back vent slit",
      "Machine wash gentle"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "skirt",
      "knit",
      "casual",
      "college",
      "under 999"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 75,
    "completeLook": [
      "el-05",
      "el-60",
      "el-20"
    ]
  },
  {
    "id": "el-34",
    "name": "Rhea Floral Wrap Party Dress",
    "brand": "ÉLAN Studio",
    "category": "Dresses",
    "subcategory": "Party Dress",
    "gender": "Women",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years"
    ],
    "price": 1890,
    "compareAt": 2390,
    "discount": 21,
    "colors": [
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      },
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Chiffon Viscose",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/w-dress-floral.jpg",
      "assets/images/angles/w-dress-floral__fit.jpg",
      "assets/images/angles/w-dress-floral__detail.jpg",
      "assets/images/angles/w-dress-floral__drape.jpg",
      "assets/images/catalog/w-dress-boho.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Feminine wrap-front midi dress with softly puffed sleeves and flowing asymmetric hem for celebrations.",
    "details": [
      "Lightweight viscose chiffon",
      "Adjustable tie waist",
      "Lined bodice & skirt",
      "Flutter cuffs"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "dress",
      "party",
      "partywear",
      "floral",
      "under 2000",
      "wedding"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 92,
    "completeLook": [
      "el-59",
      "el-20",
      "el-22"
    ]
  },
  {
    "id": "el-35",
    "name": "Alba Everyday Cotton Tee",
    "brand": "ÉLAN Essentials",
    "category": "Tops",
    "subcategory": "T-Shirt",
    "gender": "Women",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 279,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      },
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Organic Cotton",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/w-top-minimal.jpg",
      "assets/images/angles/w-top-minimal__fit.jpg",
      "assets/images/angles/w-top-minimal__detail.jpg",
      "assets/images/angles/w-top-minimal__drape.jpg",
      "assets/images/prod-knit-top.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Breathable crew-neck tee in ring-spun cotton jersey designed to become your daily capsule staple.",
    "details": [
      "100% ring-spun cotton",
      "Soft pre-shrunk finish",
      "Relaxed straight fit",
      "Under ₹299 value"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "top",
      "t-shirt",
      "tee",
      "budget",
      "under 299",
      "under 499",
      "under 500",
      "basic",
      "cotton"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 94,
    "completeLook": [
      "el-11",
      "el-60",
      "el-23"
    ]
  },
  {
    "id": "el-36",
    "name": "Mira Linen Camp-Collar Shirt",
    "brand": "ÉLAN Studio",
    "category": "Shirts",
    "subcategory": "Linen Shirt",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1190,
    "compareAt": 1490,
    "discount": 20,
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Camel",
        "hex": "#B98D63"
      },
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Linen Cotton",
    "occasion": "Travel",
    "images": [
      "assets/images/catalog/w-blouse-linen.jpg",
      "assets/images/angles/w-blouse-linen__fit.jpg",
      "assets/images/angles/w-blouse-linen__detail.jpg",
      "assets/images/angles/w-blouse-linen__drape.jpg",
      "assets/images/prod-linen-rack.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Airy camp-collar button shirt cut slightly boxy for humid summer days and relaxed weekend layering.",
    "details": [
      "55% flax linen, 45% cotton",
      "Open camp collar",
      "Natural shell buttons",
      "Easy tuck or wear loose"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shirt",
      "linen",
      "summer",
      "casual",
      "under 1500",
      "comfortable",
      "50+"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 86,
    "completeLook": [
      "el-15",
      "el-23",
      "el-60"
    ]
  },
  {
    "id": "el-37",
    "name": "Sia Tailored Trench Overcoat",
    "brand": "ÉLAN Atelier",
    "category": "Shirts",
    "subcategory": "Overcoat",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 4490,
    "compareAt": 5490,
    "discount": 18,
    "colors": [
      {
        "name": "Beige",
        "hex": "#D4C2AB"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Cotton Gabardine",
    "occasion": "Travel",
    "images": [
      "assets/images/catalog/w-coat-beige.jpg",
      "assets/images/angles/w-coat-beige__fit.jpg",
      "assets/images/angles/w-coat-beige__detail.jpg",
      "assets/images/angles/w-coat-beige__drape.jpg",
      "assets/banners/hero-campaign.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Timeless water-resistant cotton gabardine overcoat with storm flaps, belted waist and deep welt pockets.",
    "details": [
      "Water-repellent cotton twill",
      "Classic belted waist",
      "Adjustable cuff tabs",
      "Breathable lining"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "coat",
      "jacket",
      "trench",
      "winter",
      "travel",
      "office",
      "premium"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 91,
    "completeLook": [
      "el-14",
      "el-60",
      "el-19"
    ]
  },
  {
    "id": "el-38",
    "name": "Kavi Soft Lounge Cotton Top",
    "brand": "ÉLAN Essentials",
    "category": "Tops",
    "subcategory": "Long Sleeve Top",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 479,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Heather Grey",
        "hex": "#9A9C9E"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Combed Cotton",
    "occasion": "Everyday",
    "images": [
      "assets/images/prod-knit-top.jpg",
      "assets/images/angles/prod-knit-top__fit.jpg",
      "assets/images/angles/prod-knit-top__detail.jpg",
      "assets/images/angles/prod-knit-top__drape.jpg",
      "assets/images/catalog/w-top-minimal.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Soft breathable long-sleeve essential cut for unrestricted comfort from home mornings to errands.",
    "details": [
      "100% combed cotton",
      "Tagless neck print",
      "Soft ribbed cuffs",
      "Under ₹499 comfort"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "top",
      "black",
      "comfortable",
      "under 499",
      "under 500",
      "budget",
      "50+"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 82,
    "completeLook": [
      "el-15",
      "el-24",
      "el-60"
    ]
  },
  {
    "id": "el-39",
    "name": "Tara Evening Sequin Slip Dress",
    "brand": "ÉLAN Atelier",
    "category": "Dresses",
    "subcategory": "Evening Dress",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 2990,
    "compareAt": 3790,
    "discount": 21,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Wine",
        "hex": "#6B2D38"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "material": "Satin Polyester",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/w-dress-evening.jpg",
      "assets/images/angles/w-dress-evening__fit.jpg",
      "assets/images/angles/w-dress-evening__detail.jpg",
      "assets/images/angles/w-dress-evening__drape.jpg",
      "assets/images/prod-black-dress.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Statement cocktail silhouette with sleek column cut and subtle sheen crafted for night celebrations.",
    "details": [
      "Smooth evening satin",
      "Lined interior",
      "Concealed side zip",
      "Dry clean recommended"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "dress",
      "party",
      "partywear",
      "evening",
      "black",
      "cocktail"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 85,
    "completeLook": [
      "el-59",
      "el-20",
      "el-66"
    ]
  },
  {
    "id": "el-40",
    "name": "Diya Everyday Printed Top",
    "brand": "ÉLAN Essentials",
    "category": "Tops",
    "subcategory": "Blouse",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 289,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Soft Viscose",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/w-dress-boho.jpg",
      "assets/images/angles/w-dress-boho__fit.jpg",
      "assets/images/angles/w-dress-boho__detail.jpg",
      "assets/images/angles/w-dress-boho__drape.jpg",
      "assets/images/catalog/w-blouse-linen.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Lightweight airy viscose top with soft keyhole tie—easy elegance at an accessible everyday price.",
    "details": [
      "Soft breathable viscose",
      "Relaxed hip length",
      "Buttoned cuffs",
      "Under ₹299 value"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "top",
      "blouse",
      "under 299",
      "under 499",
      "under 500",
      "budget",
      "casual"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 79,
    "completeLook": [
      "el-12",
      "el-60",
      "el-22"
    ]
  },
  {
    "id": "el-41",
    "name": "Pia Classic Black Office Shirt",
    "brand": "ÉLAN Studio",
    "category": "Shirts",
    "subcategory": "Formal Shirt",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 489,
    "compareAt": 699,
    "discount": 30,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "White",
        "hex": "#F7F6F3"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Cotton Poplin",
    "occasion": "Office",
    "images": [
      "assets/images/prod-poplin-shirt.jpg",
      "assets/images/angles/prod-poplin-shirt__fit.jpg",
      "assets/images/angles/prod-poplin-shirt__detail.jpg",
      "assets/images/angles/prod-poplin-shirt__drape.jpg",
      "assets/images/catalog/w-skirt-midi.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Crisp wrinkle-easy poplin button-down tailored with subtle bust darts for a clean everyday office silhouette.",
    "details": [
      "65% cotton, 35% easy-care poly",
      "Structured point collar",
      "Matte tonal buttons",
      "Under ₹499 office staple"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shirt",
      "black",
      "formal",
      "office",
      "under 499",
      "under 500",
      "budget"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 92,
    "completeLook": [
      "el-14",
      "el-24",
      "el-59"
    ]
  },
  {
    "id": "el-42",
    "name": "Naina Comfort Chino Trousers",
    "brand": "ÉLAN Essentials",
    "category": "Trousers",
    "subcategory": "Comfort Chinos",
    "gender": "Women",
    "ageGroups": [
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 990,
    "compareAt": 1290,
    "discount": 23,
    "colors": [
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Stretch Cotton Twill",
    "occasion": "Everyday",
    "images": [
      "assets/images/prod-trousers-cream.jpg",
      "assets/images/angles/prod-trousers-cream__fit.jpg",
      "assets/images/angles/prod-trousers-cream__detail.jpg",
      "assets/images/angles/prod-trousers-cream__drape.jpg",
      "assets/images/catalog/w-trouser-cream.jpg"
    ],
    "sizeChartKey": "women_bottoms",
    "description": "Thoughtfully tailored straight chinos with smooth stretch waist engineered for adults aged 36 to 50+.",
    "details": [
      "98% cotton, 2% elastane",
      "Soft no-pinch waistband",
      "Deep front pockets",
      "Comfort fit ideal for 50+"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "trousers",
      "comfortable",
      "50+",
      "adults over 50",
      "cotton",
      "under 999",
      "office"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 89,
    "completeLook": [
      "el-29",
      "el-60",
      "el-19"
    ]
  },
  {
    "id": "el-43",
    "name": "Arjun Essential Crew T-Shirt",
    "brand": "ÉLAN Men",
    "category": "T-Shirts",
    "subcategory": "Crew Neck Tee",
    "gender": "Men",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 289,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Olive",
        "hex": "#6B6F52"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Combed Cotton",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/cat-men-hero.jpg",
      "assets/images/angles/cat-men-hero__fit.jpg",
      "assets/images/angles/cat-men-hero__detail.jpg",
      "assets/images/angles/cat-men-hero__drape.jpg",
      "assets/images/catalog/m-tshirt-white.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Ultra-soft ring-spun cotton everyday crew tee with reinforced ribbed collar that resists twisting.",
    "details": [
      "100% combed cotton, 180 GSM",
      "Pre-shrunk bio-washed",
      "Regular classic fit",
      "Under ₹299 essential"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "t-shirt",
      "tee",
      "men",
      "budget",
      "under 299",
      "under 499",
      "under 500",
      "college",
      "casual",
      "cotton"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 95,
    "completeLook": [
      "el-52",
      "el-61",
      "el-63"
    ]
  },
  {
    "id": "el-44",
    "name": "Rohan Black Oxford Shirt",
    "brand": "ÉLAN Men",
    "category": "Shirts",
    "subcategory": "Casual Shirt",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 489,
    "compareAt": 699,
    "discount": 30,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Pure Cotton Oxford",
    "occasion": "Office",
    "images": [
      "assets/images/catalog/m-shirt-black.jpg",
      "assets/images/angles/m-shirt-black__fit.jpg",
      "assets/images/angles/m-shirt-black__detail.jpg",
      "assets/images/angles/m-shirt-black__drape.jpg",
      "assets/images/catalog/m-shirt-oxford.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Versatile brushed cotton oxford shirt engineered to look crisp tucked for office or untucked for college.",
    "details": [
      "100% cotton oxford weave",
      "Button-down collar",
      "Rounded hem",
      "Black shirt under ₹500 value"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shirt",
      "black",
      "men",
      "black shirt",
      "under 499",
      "under 500",
      "budget",
      "office",
      "college",
      "casual"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 97,
    "completeLook": [
      "el-54",
      "el-62",
      "el-24"
    ]
  },
  {
    "id": "el-45",
    "name": "Kabir Crisp Formal Shirt Pack",
    "brand": "ÉLAN Men",
    "category": "Shirts",
    "subcategory": "Formal Shirt",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1190,
    "compareAt": 1490,
    "discount": 20,
    "colors": [
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Wine",
        "hex": "#6B2D38"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Long-Staple Cotton",
    "occasion": "Office",
    "images": [
      "assets/images/catalog/m-shirt-oxford.jpg",
      "assets/images/angles/m-shirt-oxford__fit.jpg",
      "assets/images/angles/m-shirt-oxford__detail.jpg",
      "assets/images/angles/m-shirt-oxford__drape.jpg",
      "assets/images/catalog/m-shirt-black.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Precision-cut formal shirts in breathable long-staple cotton twill with easy-iron finish.",
    "details": [
      "100% long-staple cotton",
      "Anti-wrinkle treatment",
      "Double-layer yoke",
      "Ideal for 18–50+ office wear"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shirt",
      "men",
      "formal",
      "office",
      "white",
      "under 1500"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 93,
    "completeLook": [
      "el-54",
      "el-62",
      "el-63"
    ]
  },
  {
    "id": "el-46",
    "name": "Dev Washed Denim Overshirt",
    "brand": "ÉLAN Men",
    "category": "Shirts",
    "subcategory": "Denim Shirt",
    "gender": "Men",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years"
    ],
    "price": 1290,
    "compareAt": 1690,
    "discount": 24,
    "colors": [
      {
        "name": "Sky Blue",
        "hex": "#99B3C7"
      },
      {
        "name": "Indigo",
        "hex": "#425B78"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Cotton Chambray",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/m-tshirt-white.jpg",
      "assets/images/angles/m-tshirt-white__fit.jpg",
      "assets/images/angles/m-tshirt-white__detail.jpg",
      "assets/images/angles/m-tshirt-white__drape.jpg",
      "assets/images/catalog/m-jacket-denim.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Softly washed chambray denim shirt designed as a breathable standalone layer or open overshirt.",
    "details": [
      "100% cotton chambray",
      "Twin chest pockets",
      "Snap brass buttons",
      "Relaxed shoulder"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shirt",
      "denim",
      "men",
      "casual",
      "college",
      "under 1500"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 83,
    "completeLook": [
      "el-52",
      "el-61",
      "el-23"
    ]
  },
  {
    "id": "el-47",
    "name": "Vikram Classic Polo T-Shirt",
    "brand": "ÉLAN Men",
    "category": "T-Shirts",
    "subcategory": "Polo Tee",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 699,
    "compareAt": 899,
    "discount": 22,
    "colors": [
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Olive",
        "hex": "#6B6F52"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Pique Cotton",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/m-shirt-black.jpg",
      "assets/images/angles/m-shirt-black__fit.jpg",
      "assets/images/angles/m-shirt-black__detail.jpg",
      "assets/images/angles/m-shirt-black__drape.jpg",
      "assets/images/catalog/cat-men-hero.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Breathable honeycomb pique polo with clean two-button placket suited for golf, campus or Friday office.",
    "details": [
      "220 GSM cotton pique",
      "Ribbed collar & cuffs",
      "Side hem vents",
      "Comfortable for all ages"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "polo",
      "t-shirt",
      "men",
      "casual",
      "under 999",
      "50+",
      "smart casual"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 89,
    "completeLook": [
      "el-55",
      "el-61",
      "el-64"
    ]
  },
  {
    "id": "el-48",
    "name": "Zain Heavyweight Fleece Hoodie",
    "brand": "ÉLAN Men",
    "category": "Jackets",
    "subcategory": "Hoodie",
    "gender": "Men",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years"
    ],
    "price": 1390,
    "compareAt": 1790,
    "discount": 22,
    "colors": [
      {
        "name": "Heather Grey",
        "hex": "#9A9C9E"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Organic Fleece",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/m-hoodie-grey.jpg",
      "assets/images/angles/m-hoodie-grey__fit.jpg",
      "assets/images/angles/m-hoodie-grey__detail.jpg",
      "assets/images/angles/m-hoodie-grey__drape.jpg",
      "assets/images/catalog/u-hoodie-rack.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Brushed interior 320 GSM cotton fleece pullover hoodie crafted for relaxed travel and campus comfort.",
    "details": [
      "80% cotton, 20% recycled poly",
      "Double-lined hood",
      "Kangaroo pocket",
      "Ribbed hem"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "hoodie",
      "sweatshirt",
      "men",
      "college",
      "winter",
      "casual",
      "under 1500"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 91,
    "completeLook": [
      "el-52",
      "el-61",
      "el-68"
    ]
  },
  {
    "id": "el-49",
    "name": "Karan Vintage Denim Jacket",
    "brand": "ÉLAN Men",
    "category": "Jackets",
    "subcategory": "Denim Jacket",
    "gender": "Men",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 1890,
    "compareAt": 2490,
    "discount": 24,
    "colors": [
      {
        "name": "Indigo",
        "hex": "#425B78"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "13oz Cotton Denim",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/m-jacket-denim.jpg",
      "assets/images/angles/m-jacket-denim__fit.jpg",
      "assets/images/angles/m-jacket-denim__detail.jpg",
      "assets/images/angles/m-jacket-denim__drape.jpg",
      "assets/images/catalog/m-jeans-blue.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Classic trucker silhouette with copper rivets, adjustable waist tabs and softly broken-in wash.",
    "details": [
      "13oz organic rigid denim",
      "Dual flap chest pockets",
      "Side welt pockets",
      "Year-round layering piece"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "jacket",
      "denim",
      "men",
      "casual",
      "college",
      "under 2000"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 90,
    "completeLook": [
      "el-43",
      "el-52",
      "el-61"
    ]
  },
  {
    "id": "el-50",
    "name": "Aryan Leather Biker Jacket",
    "brand": "ÉLAN Atelier",
    "category": "Jackets",
    "subcategory": "Leather Jacket",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 4990,
    "compareAt": 6290,
    "discount": 21,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Premium Vegan Leather",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/m-jacket-leather.jpg",
      "assets/images/angles/m-jacket-leather__fit.jpg",
      "assets/images/angles/m-jacket-leather__detail.jpg",
      "assets/images/angles/m-jacket-leather__drape.jpg",
      "assets/images/catalog/m-portrait-shirt.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Supple matte vegan leather jacket featuring minimal silver zip hardware and quilted satin lining.",
    "details": [
      "Heavyweight matte vegan leather",
      "YKK brushed zips",
      "Inner welt pocket",
      "Timeless moto cut"
    ],
    "stockStatus": "Low Stock",
    "tags": [
      "jacket",
      "leather",
      "black",
      "men",
      "party",
      "premium",
      "winter"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 88,
    "completeLook": [
      "el-43",
      "el-53",
      "el-65"
    ]
  },
  {
    "id": "el-51",
    "name": "Siddharth Checkered 3-Piece Suit",
    "brand": "ÉLAN Tailoring",
    "category": "Suits",
    "subcategory": "3-Piece Suit",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 6990,
    "compareAt": 8490,
    "discount": 18,
    "colors": [
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Charcoal",
        "hex": "#323232"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Wool Blend Suiting",
    "occasion": "Formal",
    "images": [
      "assets/images/catalog/m-suit-charcoal.jpg",
      "assets/images/angles/m-suit-charcoal__fit.jpg",
      "assets/images/angles/m-suit-charcoal__detail.jpg",
      "assets/images/angles/m-suit-charcoal__drape.jpg",
      "assets/images/catalog/e-suit-m.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Bespoke-inspired windowpane 3-piece suit featuring structured blazer, matching waistcoat and tailored trousers.",
    "details": [
      "Italian wool-viscose suiting",
      "Includes jacket, vest & trouser",
      "Half-canvas chest construction",
      "Wedding & executive ready"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "suit",
      "blazer",
      "formal",
      "men",
      "wedding",
      "office",
      "premium"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 94,
    "completeLook": [
      "el-45",
      "el-62",
      "el-64"
    ]
  },
  {
    "id": "el-52",
    "name": "Neil Slim Stretch Blue Jeans",
    "brand": "ÉLAN Denim",
    "category": "Jeans",
    "subcategory": "Slim Jeans",
    "gender": "Men",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 990,
    "compareAt": 1290,
    "discount": 23,
    "colors": [
      {
        "name": "Indigo",
        "hex": "#425B78"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "material": "Stretch Cotton Denim",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/m-jeans-blue.jpg",
      "assets/images/angles/m-jeans-blue__fit.jpg",
      "assets/images/angles/m-jeans-blue__detail.jpg",
      "assets/images/angles/m-jeans-blue__drape.jpg",
      "assets/images/catalog/m-jacket-denim.jpg"
    ],
    "sizeChartKey": "denim_waist",
    "description": "Clean everyday slim-straight jeans crafted with 2% comfort stretch for unrestricted campus and commute wear.",
    "details": [
      "98% cotton, 2% elastane",
      "Mid-rise comfort fit",
      "Reinforced seam stitching",
      "Under ₹999 best value"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "jeans",
      "denim",
      "men",
      "blue",
      "casual",
      "college",
      "under 999"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 96,
    "completeLook": [
      "el-43",
      "el-44",
      "el-61"
    ]
  },
  {
    "id": "el-53",
    "name": "Aarav Charcoal Tapered Jeans",
    "brand": "ÉLAN Denim",
    "category": "Jeans",
    "subcategory": "Tapered Jeans",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1490,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Charcoal",
        "hex": "#323232"
      }
    ],
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "material": "Cotton Denim",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/m-trousers-slim.jpg",
      "assets/images/angles/m-trousers-slim__fit.jpg",
      "assets/images/angles/m-trousers-slim__detail.jpg",
      "assets/images/angles/m-trousers-slim__drape.jpg",
      "assets/images/catalog/m-jeans-blue.jpg"
    ],
    "sizeChartKey": "denim_waist",
    "description": "Refined dark-wash denim cut roomier through the seat with a sharp modern taper to the ankle.",
    "details": [
      "12oz organic stretch denim",
      "Matte oxidized rivets",
      "Versatile dress-up denim",
      "Machine wash inside out"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "jeans",
      "black",
      "men",
      "casual",
      "under 1500",
      "comfortable"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 82,
    "completeLook": [
      "el-44",
      "el-50",
      "el-62"
    ]
  },
  {
    "id": "el-54",
    "name": "Kabir Comfort Pleated Trousers",
    "brand": "ÉLAN Men",
    "category": "Trousers",
    "subcategory": "Formal Trousers",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1290,
    "compareAt": 1590,
    "discount": 19,
    "colors": [
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Charcoal",
        "hex": "#323232"
      },
      {
        "name": "Beige",
        "hex": "#D4C2AB"
      }
    ],
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "material": "Cotton Viscose Twill",
    "occasion": "Office",
    "images": [
      "assets/images/catalog/m-trousers-slim.jpg",
      "assets/images/angles/m-trousers-slim__fit.jpg",
      "assets/images/angles/m-trousers-slim__detail.jpg",
      "assets/images/angles/m-trousers-slim__drape.jpg",
      "assets/images/catalog/e-suit-m.jpg"
    ],
    "sizeChartKey": "men_bottoms",
    "description": "Wrinkle-resistant tailored trousers with subtle comfort-stretch waist engineered for long office days and 50+ ease.",
    "details": [
      "Breathable cotton-viscose",
      "Expandable comfort waistband",
      "Side slant & button rear pockets",
      "Ideal for adults 36–50+"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "trousers",
      "pants",
      "men",
      "formal",
      "office",
      "comfortable",
      "50+",
      "adults over 50",
      "under 1500"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 94,
    "completeLook": [
      "el-44",
      "el-45",
      "el-62"
    ]
  },
  {
    "id": "el-55",
    "name": "Raghav Tailored Chino Shorts",
    "brand": "ÉLAN Men",
    "category": "Shorts",
    "subcategory": "Chino Shorts",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 699,
    "compareAt": 899,
    "discount": 22,
    "colors": [
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Olive",
        "hex": "#6B6F52"
      }
    ],
    "sizes": [
      "28",
      "30",
      "32",
      "34",
      "36",
      "38"
    ],
    "material": "Brushed Cotton Twill",
    "occasion": "Travel",
    "images": [
      "assets/images/catalog/m-shorts-chino.jpg",
      "assets/images/angles/m-shorts-chino__fit.jpg",
      "assets/images/angles/m-shorts-chino__detail.jpg",
      "assets/images/angles/m-shorts-chino__drape.jpg",
      "assets/images/catalog/cat-men-hero.jpg"
    ],
    "sizeChartKey": "men_bottoms",
    "description": "Clean knee-grazing chino shorts in soft enzyme-washed cotton twill for coastal weekends and humid commutes.",
    "details": [
      "100% brushed cotton twill",
      "9\" classic inseam",
      "Zip fly & button closure",
      "4 functional pockets"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shorts",
      "men",
      "summer",
      "casual",
      "travel",
      "under 999",
      "comfortable"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 81,
    "completeLook": [
      "el-47",
      "el-61",
      "el-23"
    ]
  },
  {
    "id": "el-56",
    "name": "Veer Noir Evening Blazer",
    "brand": "ÉLAN Tailoring",
    "category": "Suits",
    "subcategory": "Evening Blazer",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 3990,
    "compareAt": 4890,
    "discount": 18,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Wool Blend",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/m-portrait-shirt.jpg",
      "assets/images/angles/m-portrait-shirt__fit.jpg",
      "assets/images/angles/m-portrait-shirt__detail.jpg",
      "assets/images/angles/m-portrait-shirt__drape.jpg",
      "assets/images/catalog/m-blazer-dark.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Sleek satin-lapel tuxedo-inspired blazer designed for cocktail nights, receptions and milestone evenings.",
    "details": [
      "Sharp single-button closure",
      "Satin peak lapels",
      "Dual back vents",
      "Full silky lining"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "blazer",
      "suit",
      "black",
      "men",
      "party",
      "partywear",
      "formal",
      "wedding"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 92,
    "completeLook": [
      "el-44",
      "el-53",
      "el-62"
    ]
  },
  {
    "id": "el-57",
    "name": "Sameer Classic Navy Office Suit",
    "brand": "ÉLAN Tailoring",
    "category": "Suits",
    "subcategory": "2-Piece Suit",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 5490,
    "compareAt": 6490,
    "discount": 15,
    "colors": [
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Charcoal",
        "hex": "#323232"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Merino Wool Blend",
    "occasion": "Formal",
    "images": [
      "assets/images/catalog/m-editorial-1.jpg",
      "assets/images/angles/m-editorial-1__fit.jpg",
      "assets/images/angles/m-editorial-1__detail.jpg",
      "assets/images/angles/m-editorial-1__drape.jpg",
      "assets/images/catalog/e-suit-m.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Modern slim-regular navy 2-piece suit built with breathable lining and crisp natural shoulder line.",
    "details": [
      "Merino-blend year-round suiting",
      "Jacket + flat-front trouser",
      "Interior phone pocket",
      "Tailor-friendly seam allowance"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "suit",
      "navy",
      "formal",
      "office",
      "men",
      "premium",
      "wedding"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 91,
    "completeLook": [
      "el-45",
      "el-62",
      "el-64"
    ]
  },
  {
    "id": "el-58",
    "name": "Rudra Festive Silk Kurta",
    "brand": "ÉLAN Heritage",
    "category": "Ethnic Wear",
    "subcategory": "Men's Kurta",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1490,
    "compareAt": 1890,
    "discount": 21,
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Ochre",
        "hex": "#C6933B"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Cotton Silk",
    "occasion": "Festive",
    "images": [
      "assets/images/catalog/e-kurta-m.jpg",
      "assets/images/angles/e-kurta-m__fit.jpg",
      "assets/images/angles/e-kurta-m__detail.jpg",
      "assets/images/angles/e-kurta-m__drape.jpg",
      "assets/images/catalog/m-suit-charcoal.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Tailored mandarin-collar festive kurta in subtly lustrous cotton-silk with delicate tonal placket stitching.",
    "details": [
      "Breathable cotton-silk weave",
      "Mandarin collar & cuffs",
      "Side pockets",
      "Festive, wedding & Diwali ready"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "kurta",
      "ethnic",
      "men",
      "festive",
      "wedding",
      "indian",
      "under 1500"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 89,
    "completeLook": [
      "el-62",
      "el-64",
      "el-24"
    ]
  },
  {
    "id": "el-59",
    "name": "Elysia Strappy Block Heels",
    "brand": "ÉLAN Footwear",
    "category": "Footwear",
    "subcategory": "Heels",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 1490,
    "compareAt": 1890,
    "discount": 21,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      },
      {
        "name": "Wine",
        "hex": "#6B2D38"
      }
    ],
    "sizes": [
      "UK 4",
      "UK 5",
      "UK 6",
      "UK 7",
      "UK 8"
    ],
    "material": "Vegan Leather",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/f-heels-w.jpg",
      "assets/images/angles/f-heels-w__fit.jpg",
      "assets/images/angles/f-heels-w__detail.jpg",
      "assets/images/angles/f-heels-w__drape.jpg",
      "assets/images/catalog/w-dress-evening.jpg"
    ],
    "sizeChartKey": "footwear_adult",
    "description": "Architectural cushioned block-heel sandals built for hours of poised celebration without foot fatigue.",
    "details": [
      "Memory-foam cushioned insole",
      "2.5\" stable block heel",
      "Anti-slip resin sole",
      "Adjustable ankle buckle"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shoes",
      "footwear",
      "heels",
      "women",
      "party",
      "wedding",
      "under 1500"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 91,
    "completeLook": [
      "el-01",
      "el-34",
      "el-20"
    ]
  },
  {
    "id": "el-60",
    "name": "Sora Minimalist White Sneakers",
    "brand": "ÉLAN Footwear",
    "category": "Footwear",
    "subcategory": "Sneakers",
    "gender": "Unisex",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1290,
    "compareAt": 1590,
    "discount": 19,
    "colors": [
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      }
    ],
    "sizes": [
      "UK 4",
      "UK 5",
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ],
    "material": "Vegan Leather",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/f-sneaker-white.jpg",
      "assets/images/angles/f-sneaker-white__fit.jpg",
      "assets/images/angles/f-sneaker-white__detail.jpg",
      "assets/images/angles/f-sneaker-white__drape.jpg",
      "assets/images/catalog/f-sandals-w.jpg"
    ],
    "sizeChartKey": "footwear_adult",
    "description": "Featherlight low-profile court sneakers featuring plush Ortholite-style cushioning for effortless daily walking.",
    "details": [
      "Breathable perforated upper",
      "Cushioned arch support",
      "Non-marking rubber sole",
      "Unisex sizing UK 4–10"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shoes",
      "footwear",
      "sneakers",
      "white",
      "unisex",
      "women",
      "men",
      "comfortable",
      "50+",
      "under 1500"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 95,
    "completeLook": [
      "el-11",
      "el-52",
      "el-23"
    ]
  },
  {
    "id": "el-61",
    "name": "Terra Tan Canvas Sneakers",
    "brand": "ÉLAN Footwear",
    "category": "Footwear",
    "subcategory": "Casual Sneakers",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1590,
    "compareAt": 1990,
    "discount": 20,
    "colors": [
      {
        "name": "Camel",
        "hex": "#B98D63"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "material": "Canvas & Suede",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/f-sandals-w.jpg",
      "assets/images/angles/f-sandals-w__fit.jpg",
      "assets/images/angles/f-sandals-w__detail.jpg",
      "assets/images/angles/f-sandals-w__drape.jpg",
      "assets/images/catalog/f-sneaker-sport.jpg"
    ],
    "sizeChartKey": "footwear_adult",
    "description": "Warm camel everyday sneakers pairing rugged woven canvas with padded ankle collars for city comfort.",
    "details": [
      "Heavyweight organic canvas",
      "Padded textile lining",
      "Vulcanised gum outsole",
      "Extra lace pair included"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shoes",
      "footwear",
      "sneakers",
      "men",
      "casual",
      "college",
      "under 2000"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 86,
    "completeLook": [
      "el-52",
      "el-55",
      "el-68"
    ]
  },
  {
    "id": "el-62",
    "name": "Oxford Tan Formal Dress Shoes",
    "brand": "ÉLAN Footwear",
    "category": "Footwear",
    "subcategory": "Formal Shoes",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1890,
    "compareAt": 2490,
    "discount": 24,
    "colors": [
      {
        "name": "Cognac Tan",
        "hex": "#A4714A"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "material": "Burnished Leather",
    "occasion": "Formal",
    "images": [
      "assets/images/catalog/f-formal-m.jpg",
      "assets/images/angles/f-formal-m__fit.jpg",
      "assets/images/angles/f-formal-m__detail.jpg",
      "assets/images/angles/f-formal-m__drape.jpg",
      "assets/images/catalog/f-loafer-black.jpg"
    ],
    "sizeChartKey": "footwear_adult",
    "description": "Hand-burnished cap-toe derby formal shoes engineered with cushioned memory footbeds for executive comfort.",
    "details": [
      "Full-grain leather finish",
      "Cushioned breathable insole",
      "Flexible grip outsole",
      "Office, formal & wedding ready"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shoes",
      "formal",
      "men",
      "formal shoes",
      "leather",
      "office",
      "wedding",
      "under 2000"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 96,
    "completeLook": [
      "el-51",
      "el-54",
      "el-64"
    ]
  },
  {
    "id": "el-63",
    "name": "Noir Penny Comfort Loafers",
    "brand": "ÉLAN Footwear",
    "category": "Footwear",
    "subcategory": "Loafers",
    "gender": "Unisex",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1690,
    "compareAt": 2190,
    "discount": 23,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "UK 5",
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "material": "Supple Vegan Leather",
    "occasion": "Office",
    "images": [
      "assets/images/catalog/f-loafer-black.jpg",
      "assets/images/angles/f-loafer-black__fit.jpg",
      "assets/images/angles/f-loafer-black__detail.jpg",
      "assets/images/angles/f-loafer-black__drape.jpg",
      "assets/images/catalog/f-formal-m.jpg"
    ],
    "sizeChartKey": "footwear_adult",
    "description": "Slip-on minimalist penny loafers offering zero-break-in comfort suited for workwear and adults over 50.",
    "details": [
      "Soft slip-on heel counter",
      "Memory foam sockliner",
      "Lightweight flexible sole",
      "Unisex classic profile"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shoes",
      "loafers",
      "formal",
      "black",
      "comfortable",
      "50+",
      "men",
      "women",
      "under 2000"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 90,
    "completeLook": [
      "el-54",
      "el-14",
      "el-24"
    ]
  },
  {
    "id": "el-64",
    "name": "Chronos Minimalist Leather Watch",
    "brand": "ÉLAN Timepieces",
    "category": "Watches",
    "subcategory": "Analog Watch",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1990,
    "compareAt": 2490,
    "discount": 20,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Cognac Tan",
        "hex": "#A4714A"
      },
      {
        "name": "Silver",
        "hex": "#C2C4C6"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Stainless Steel & Leather",
    "occasion": "Office",
    "images": [
      "assets/images/catalog/a-watch-leather.jpg",
      "assets/images/angles/a-watch-leather__fit.jpg",
      "assets/images/angles/a-watch-leather__detail.jpg",
      "assets/images/angles/a-watch-leather__drape.jpg",
      "assets/images/catalog/a-watch-silver.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Clean 40mm architectural dial with scratch-resistant mineral crystal and interchangeable leather strap.",
    "details": [
      "Japanese quartz movement",
      "3 ATM splash resistant",
      "Quick-release leather strap",
      "1-year showcase warranty"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "watch",
      "watches",
      "men",
      "formal",
      "leather",
      "gift",
      "under 2000"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 93,
    "completeLook": [
      "el-51",
      "el-45",
      "el-62"
    ]
  },
  {
    "id": "el-65",
    "name": "Stride Velocity Knit Trainers",
    "brand": "ÉLAN Footwear",
    "category": "Footwear",
    "subcategory": "Sports Shoes",
    "gender": "Unisex",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 1990,
    "compareAt": 2690,
    "discount": 26,
    "colors": [
      {
        "name": "Wine",
        "hex": "#6B2D38"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Heather Grey",
        "hex": "#9A9C9E"
      }
    ],
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10",
      "UK 11"
    ],
    "material": "Engineered Mesh",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/f-sneaker-sport.jpg",
      "assets/images/angles/f-sneaker-sport__fit.jpg",
      "assets/images/angles/f-sneaker-sport__detail.jpg",
      "assets/images/angles/f-sneaker-sport__drape.jpg",
      "assets/images/catalog/f-sneaker-white.jpg"
    ],
    "sizeChartKey": "footwear_adult",
    "description": "Responsive shock-absorbing runners with breathable knit uppers designed for gym, walks and travel.",
    "details": [
      "Air-flow knit upper",
      "Shock-absorbing EVA midsole",
      "High-traction rubber outsole",
      "Lightweight 260g per shoe"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shoes",
      "sneakers",
      "sports",
      "running",
      "unisex",
      "men",
      "college"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 85,
    "completeLook": [
      "el-48",
      "el-52",
      "el-68"
    ]
  },
  {
    "id": "el-66",
    "name": "Aurelia Layered Gold Necklace",
    "brand": "ÉLAN Jewels",
    "category": "Jewellery",
    "subcategory": "Necklace",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 599,
    "compareAt": 799,
    "discount": 25,
    "colors": [
      {
        "name": "18k Gold",
        "hex": "#C8A35A"
      },
      {
        "name": "Silver",
        "hex": "#C2C4C6"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "18k Gold Plated",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/a-jewel-necklace.jpg",
      "assets/images/angles/a-jewel-necklace__fit.jpg",
      "assets/images/angles/a-jewel-necklace__detail.jpg",
      "assets/images/angles/a-jewel-necklace__drape.jpg",
      "assets/images/catalog/a-jewel-layered.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Delicate dual-strand chain necklace with brushed coin pendant crafted for effortless necklines.",
    "details": [
      "Anti-tarnish gold plating",
      "Adjustable 16\"–19\" clasp",
      "Nickel-free safe alloy",
      "Gift-ready keepsake box"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "jewellery",
      "jewelry",
      "necklace",
      "gold",
      "party",
      "gift",
      "under 999"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 91,
    "completeLook": [
      "el-01",
      "el-22",
      "el-27"
    ]
  },
  {
    "id": "el-67",
    "name": "Lumière Classic Silver Watch",
    "brand": "ÉLAN Timepieces",
    "category": "Watches",
    "subcategory": "Minimalist Watch",
    "gender": "Unisex",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1790,
    "compareAt": 2290,
    "discount": 22,
    "colors": [
      {
        "name": "Silver",
        "hex": "#C2C4C6"
      },
      {
        "name": "White",
        "hex": "#F7F6F3"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Brushed Steel",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/a-watch-silver.jpg",
      "assets/images/angles/a-watch-silver__fit.jpg",
      "assets/images/angles/a-watch-silver__detail.jpg",
      "assets/images/angles/a-watch-silver__drape.jpg",
      "assets/images/catalog/a-watch-minimal.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Refined 36mm brushed stainless timepiece with minimalist baton indices suitable for every wrist.",
    "details": [
      "Precision quartz movement",
      "Adjustable steel mesh strap",
      "Minimal sunray dial",
      "Unisex timeless design"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "watch",
      "watches",
      "silver",
      "unisex",
      "women",
      "men",
      "under 2000",
      "gift"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 89,
    "completeLook": [
      "el-08",
      "el-45",
      "el-66"
    ]
  },
  {
    "id": "el-68",
    "name": "Nomad Minimalist Laptop Backpack",
    "brand": "ÉLAN Bags",
    "category": "Bags",
    "subcategory": "Backpack",
    "gender": "Unisex",
    "ageGroups": [
      "8–12 years",
      "13–17 years",
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1190,
    "compareAt": 1490,
    "discount": 20,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Charcoal",
        "hex": "#323232"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Water-Resistant Canvas",
    "occasion": "School",
    "images": [
      "assets/images/catalog/a-belt-wallet-1.jpg",
      "assets/images/angles/a-belt-wallet-1__fit.jpg",
      "assets/images/angles/a-belt-wallet-1__detail.jpg",
      "assets/images/angles/a-belt-wallet-1__drape.jpg",
      "assets/images/catalog/bag-crossbody.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Structured water-resistant everyday backpack fitting 15.6\" laptops, textbooks or weekend essentials.",
    "details": [
      "Water-repellent ballistic weave",
      "Padded ergonomic straps",
      "Hidden passport zip pocket",
      "College, office & school ready"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "bag",
      "backpack",
      "school",
      "college",
      "travel",
      "black",
      "unisex",
      "under 1500"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 94,
    "completeLook": [
      "el-48",
      "el-60",
      "el-23"
    ]
  },
  {
    "id": "el-69",
    "name": "Cloud Bear Fleece Baby Romper",
    "brand": "ÉLAN Little",
    "category": "Baby Clothing",
    "subcategory": "Baby Romper",
    "gender": "Kids",
    "ageGroups": [
      "0–12 months"
    ],
    "price": 699,
    "compareAt": 899,
    "discount": 22,
    "colors": [
      {
        "name": "Taupe",
        "hex": "#9B8977"
      },
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      }
    ],
    "sizes": [
      "0-6M",
      "6-12M"
    ],
    "material": "Organic Cotton Fleece",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/k-baby-romper.jpg",
      "assets/images/angles/k-baby-romper__fit.jpg",
      "assets/images/angles/k-baby-romper__detail.jpg",
      "assets/images/angles/k-baby-romper__drape.jpg",
      "assets/images/catalog/k-toddler-knit.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Ultra-soft plush baby romper with gentle hooded ears, full front zip and covered chin guard for cosy naps.",
    "details": [
      "100% gentle cotton-fleece",
      "Covered safety zipper",
      "Footed warmth",
      "Nickel-free soft finish"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "baby",
      "baby clothes",
      "romper",
      "newborn",
      "infant",
      "under 800",
      "under 999",
      "winter"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 96,
    "completeLook": [
      "el-72",
      "el-86",
      "el-88"
    ]
  },
  {
    "id": "el-70",
    "name": "Organic Newborn Muslin Onesie",
    "brand": "ÉLAN Little",
    "category": "Baby Clothing",
    "subcategory": "Bodysuit",
    "gender": "Kids",
    "ageGroups": [
      "0–12 months"
    ],
    "price": 299,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      },
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      }
    ],
    "sizes": [
      "0-6M",
      "6-12M"
    ],
    "material": "Organic Cotton",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/k-girls-dress.jpg",
      "assets/images/angles/k-girls-dress__fit.jpg",
      "assets/images/angles/k-girls-dress__detail.jpg",
      "assets/images/angles/k-girls-dress__drape.jpg",
      "assets/images/catalog/k-baby-romper.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Feather-soft breathable cotton baby bodysuit crafted with envelope shoulders for stress-free changing.",
    "details": [
      "GOTS organic 100% cotton",
      "Snap bottom closure",
      "Hypoallergenic dye-free finish",
      "Under ₹299 baby essential"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "baby",
      "baby clothes",
      "onesie",
      "under 299",
      "under 499",
      "under 500",
      "under 800",
      "budget"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 94,
    "completeLook": [
      "el-69",
      "el-71",
      "el-87"
    ]
  },
  {
    "id": "el-71",
    "name": "Linen Baby Essentials Gift Set",
    "brand": "ÉLAN Little",
    "category": "Baby Clothing",
    "subcategory": "Baby Set",
    "gender": "Kids",
    "ageGroups": [
      "0–12 months"
    ],
    "price": 799,
    "compareAt": 999,
    "discount": 20,
    "colors": [
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      }
    ],
    "sizes": [
      "0-6M",
      "6-12M"
    ],
    "material": "Cotton Linen",
    "occasion": "Festive",
    "images": [
      "assets/images/catalog/k-girls-dress.jpg",
      "assets/images/angles/k-girls-dress__fit.jpg",
      "assets/images/angles/k-girls-dress__detail.jpg",
      "assets/images/angles/k-girls-dress__drape.jpg",
      "assets/images/catalog/k-clothes-rack.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Curated baby starter trio pairing a breathable white cotton tee, soft pom beanie and cushioned baby socks.",
    "details": [
      "Soft pure cotton tee",
      "Knit pom-pom cap",
      "Anti-slip cotton booties",
      "Gift-ready under ₹800"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "baby",
      "baby clothes",
      "gift",
      "set",
      "newborn",
      "under 800",
      "under 999"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 89,
    "completeLook": [
      "el-69",
      "el-70"
    ]
  },
  {
    "id": "el-72",
    "name": "Pebble Knit Toddler Pullover",
    "brand": "ÉLAN Little",
    "category": "Toddler Clothing",
    "subcategory": "Knit Sweater",
    "gender": "Kids",
    "ageGroups": [
      "1–3 years",
      "4–7 years"
    ],
    "price": 749,
    "compareAt": 949,
    "discount": 21,
    "colors": [
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      },
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      },
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      }
    ],
    "sizes": [
      "1-2Y",
      "2-3Y",
      "4-5Y"
    ],
    "material": "Organic Cotton Knit",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/k-toddler-knit.jpg",
      "assets/images/angles/k-toddler-knit__fit.jpg",
      "assets/images/angles/k-toddler-knit__detail.jpg",
      "assets/images/angles/k-toddler-knit__drape.jpg",
      "assets/images/catalog/k-clothes-rack.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Breathable heirloom-feel cotton knit sweater soft against sensitive toddler skin without scratchy wool.",
    "details": [
      "100% organic cotton knit",
      "Easy shoulder buttons",
      "Stretch ribbed neckline",
      "Machine washable gentle"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "toddler",
      "kids",
      "sweater",
      "knit",
      "under 800",
      "under 999",
      "winter"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 92,
    "completeLook": [
      "el-73",
      "el-86",
      "el-89"
    ]
  },
  {
    "id": "el-73",
    "name": "Sprout Polka Cotton Tunic Set",
    "brand": "ÉLAN Little",
    "category": "Toddler Clothing",
    "subcategory": "Co-ord Set",
    "gender": "Kids",
    "ageGroups": [
      "1–3 years",
      "4–7 years"
    ],
    "price": 699,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      }
    ],
    "sizes": [
      "1-2Y",
      "2-3Y",
      "4-5Y"
    ],
    "material": "Handblock Cotton",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/k-party-dress.jpg",
      "assets/images/angles/k-party-dress__fit.jpg",
      "assets/images/angles/k-party-dress__detail.jpg",
      "assets/images/angles/k-party-dress__drape.jpg",
      "assets/images/catalog/k-clothes-rack.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Playful breathable ivory block-print cotton tunic paired with soft cuffed shorts for sunny park days.",
    "details": [
      "100% airy handloom cotton",
      "Non-toxic vegetable prints",
      "Gentle elastic waist",
      "Easy movement for play"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "toddler",
      "kids",
      "girls",
      "cotton",
      "casual",
      "under 800",
      "under 999",
      "summer"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 88,
    "completeLook": [
      "el-86",
      "el-88"
    ]
  },
  {
    "id": "el-74",
    "name": "Cotton Toddler Sleep Romper",
    "brand": "ÉLAN Little",
    "category": "Toddler Clothing",
    "subcategory": "Sleepsuit",
    "gender": "Kids",
    "ageGroups": [
      "0–12 months",
      "1–3 years"
    ],
    "price": 449,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Sky Blue",
        "hex": "#99B3C7"
      },
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      }
    ],
    "sizes": [
      "0-6M",
      "6-12M",
      "1-2Y",
      "2-3Y"
    ],
    "material": "Organic Jersey",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/k-baby-romper.jpg",
      "assets/images/angles/k-baby-romper__fit.jpg",
      "assets/images/angles/k-baby-romper__detail.jpg",
      "assets/images/angles/k-baby-romper__drape.jpg",
      "assets/images/catalog/k-toddler-knit.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Tagless breathable jersey sleepsuit with two-way zipper crafted for peaceful nights and quick changes.",
    "details": [
      "100% combed organic cotton",
      "Two-way safety zip",
      "Soft cuff folds",
      "Under ₹499 toddler staple"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "baby",
      "toddler",
      "baby clothes",
      "sleepwear",
      "under 499",
      "under 500",
      "under 800",
      "budget"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 86,
    "completeLook": [
      "el-70",
      "el-69"
    ]
  },
  {
    "id": "el-75",
    "name": "Scout Boys Everyday Tee Pack",
    "brand": "ÉLAN Little",
    "category": "Boys Clothing",
    "subcategory": "T-Shirt",
    "gender": "Kids",
    "ageGroups": [
      "4–7 years",
      "8–12 years"
    ],
    "price": 349,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Olive",
        "hex": "#6B6F52"
      }
    ],
    "sizes": [
      "4-5Y",
      "6-7Y",
      "8-10Y",
      "11-12Y"
    ],
    "material": "Combed Cotton",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/k-uniform-school.jpg",
      "assets/images/angles/k-uniform-school__fit.jpg",
      "assets/images/angles/k-uniform-school__detail.jpg",
      "assets/images/angles/k-uniform-school__drape.jpg",
      "assets/images/catalog/cat-men-hero.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Durable playground-ready organic cotton crew tee designed to survive endless washes without fading.",
    "details": [
      "100% durable cotton jersey",
      "Reinforced shoulder seams",
      "Tagless itch-free neck",
      "Under ₹499 boys basic"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "boys",
      "kids",
      "t-shirt",
      "under 499",
      "under 500",
      "budget",
      "cotton",
      "casual"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 90,
    "completeLook": [
      "el-76",
      "el-86",
      "el-68"
    ]
  },
  {
    "id": "el-76",
    "name": "Junior Chino Play Shorts",
    "brand": "ÉLAN Little",
    "category": "Boys Clothing",
    "subcategory": "Shorts",
    "gender": "Kids",
    "ageGroups": [
      "4–7 years",
      "8–12 years"
    ],
    "price": 499,
    "compareAt": 649,
    "discount": 23,
    "colors": [
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      }
    ],
    "sizes": [
      "4-5Y",
      "6-7Y",
      "8-10Y",
      "11-12Y"
    ],
    "material": "Stretch Cotton Twill",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/m-shorts-chino.jpg",
      "assets/images/angles/m-shorts-chino__fit.jpg",
      "assets/images/angles/m-shorts-chino__detail.jpg",
      "assets/images/angles/m-shorts-chino__drape.jpg",
      "assets/images/catalog/k-uniform-school.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Comfortable pull-on chino shorts with drawstring elastic waist and double-stitched knees for active kids.",
    "details": [
      "98% cotton, 2% elastane",
      "Soft rib elastic waist",
      "Deep treasure pockets",
      "Easy pull-on fit"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "boys",
      "kids",
      "shorts",
      "under 499",
      "under 500",
      "casual",
      "summer"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 82,
    "completeLook": [
      "el-75",
      "el-86"
    ]
  },
  {
    "id": "el-77",
    "name": "Jr. Oxford Button-Down Shirt",
    "brand": "ÉLAN Little",
    "category": "Boys Clothing",
    "subcategory": "Shirt",
    "gender": "Kids",
    "ageGroups": [
      "4–7 years",
      "8–12 years"
    ],
    "price": 699,
    "compareAt": 899,
    "discount": 22,
    "colors": [
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Sky Blue",
        "hex": "#99B3C7"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      }
    ],
    "sizes": [
      "4-5Y",
      "6-7Y",
      "8-10Y",
      "11-12Y"
    ],
    "material": "Pure Cotton Oxford",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/m-shirt-oxford.jpg",
      "assets/images/angles/m-shirt-oxford__fit.jpg",
      "assets/images/angles/m-shirt-oxford__detail.jpg",
      "assets/images/angles/m-shirt-oxford__drape.jpg",
      "assets/images/catalog/k-uniform-school.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Crisp miniature oxford shirt ready for birthdays, school concerts and family celebrations.",
    "details": [
      "100% soft brushed oxford",
      "Rounded collar points",
      "Easy button closure",
      "Breathable all-season"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "boys",
      "kids",
      "shirt",
      "party",
      "partywear",
      "under 999",
      "school"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 84,
    "completeLook": [
      "el-76",
      "el-85"
    ]
  },
  {
    "id": "el-78",
    "name": "Meadow Embroidered Girls Dress",
    "brand": "ÉLAN Little",
    "category": "Girls Clothing",
    "subcategory": "Party Dress",
    "gender": "Kids",
    "ageGroups": [
      "1–3 years",
      "4–7 years",
      "8–12 years"
    ],
    "price": 990,
    "compareAt": 1290,
    "discount": 23,
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      }
    ],
    "sizes": [
      "1-2Y",
      "2-3Y",
      "4-5Y",
      "6-7Y",
      "8-10Y"
    ],
    "material": "Soft Cotton Voile",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/k-clothes-rack.jpg",
      "assets/images/angles/k-clothes-rack__fit.jpg",
      "assets/images/angles/k-clothes-rack__detail.jpg",
      "assets/images/angles/k-clothes-rack__drape.jpg",
      "assets/images/catalog/k-party-dress.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Airy heirloom ivory dress adorned with delicate floral chest embroidery and lined in featherlight cotton.",
    "details": [
      "Breathable cotton voile",
      "Hand-feel floral embroidery",
      "Rear pearl buttons",
      "Birthday & festive ready"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "girls",
      "kids",
      "dress",
      "party",
      "partywear",
      "festive",
      "under 999"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 95,
    "completeLook": [
      "el-87",
      "el-89"
    ]
  },
  {
    "id": "el-79",
    "name": "Petal Twirl Everyday Frock",
    "brand": "ÉLAN Little",
    "category": "Girls Clothing",
    "subcategory": "Casual Dress",
    "gender": "Kids",
    "ageGroups": [
      "4–7 years",
      "8–12 years"
    ],
    "price": 599,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      },
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      }
    ],
    "sizes": [
      "4-5Y",
      "6-7Y",
      "8-10Y",
      "11-12Y"
    ],
    "material": "Organic Cotton",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/k-party-dress.jpg",
      "assets/images/angles/k-party-dress__fit.jpg",
      "assets/images/angles/k-party-dress__detail.jpg",
      "assets/images/angles/k-party-dress__drape.jpg",
      "assets/images/catalog/k-clothes-rack.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Easy twirl-ready organic cotton frock built with breezy sleeves and roomy skirt for summer adventures.",
    "details": [
      "100% soft cotton",
      "No-itch cotton lining",
      "Hidden side pockets",
      "Under ₹999 everyday joy"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "girls",
      "kids",
      "dress",
      "casual",
      "summer",
      "under 999"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 87,
    "completeLook": [
      "el-87",
      "el-86"
    ]
  },
  {
    "id": "el-80",
    "name": "Junior Knit Cardigan",
    "brand": "ÉLAN Little",
    "category": "Girls Clothing",
    "subcategory": "Cardigan",
    "gender": "Kids",
    "ageGroups": [
      "4–7 years",
      "8–12 years"
    ],
    "price": 799,
    "compareAt": 999,
    "discount": 20,
    "colors": [
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      },
      {
        "name": "Wine",
        "hex": "#6B2D38"
      },
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      }
    ],
    "sizes": [
      "4-5Y",
      "6-7Y",
      "8-10Y",
      "11-12Y"
    ],
    "material": "Cotton Blend Knit",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/k-toddler-knit.jpg",
      "assets/images/angles/k-toddler-knit__fit.jpg",
      "assets/images/angles/k-toddler-knit__detail.jpg",
      "assets/images/angles/k-toddler-knit__drape.jpg",
      "assets/images/catalog/k-clothes-rack.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Layering-ready button cardigan in butter-soft knit suitable for breezy school mornings and family trips.",
    "details": [
      "Soft pill-resistant knit",
      "Wood-look matte buttons",
      "Ribbed cuffs",
      "Machine wash cold"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "girls",
      "kids",
      "cardigan",
      "sweater",
      "winter",
      "school",
      "under 800",
      "under 999"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 81,
    "completeLook": [
      "el-78",
      "el-85"
    ]
  },
  {
    "id": "el-81",
    "name": "Scholar Crisp White School Shirt",
    "brand": "ÉLAN School",
    "category": "Schoolwear",
    "subcategory": "School Shirt",
    "gender": "Kids",
    "ageGroups": [
      "4–7 years",
      "8–12 years",
      "13–17 years"
    ],
    "price": 389,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "White",
        "hex": "#F7F6F3"
      }
    ],
    "sizes": [
      "4-5Y",
      "6-7Y",
      "8-10Y",
      "11-12Y"
    ],
    "material": "Easy-Iron Cotton Blend",
    "occasion": "School",
    "images": [
      "assets/images/catalog/k-uniform-school.jpg",
      "assets/images/angles/k-uniform-school__fit.jpg",
      "assets/images/angles/k-uniform-school__detail.jpg",
      "assets/images/angles/k-uniform-school__drape.jpg",
      "assets/images/catalog/m-shirt-oxford.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Stain-release crisp white school uniform shirt built for weekday resilience and all-day classroom breathability.",
    "details": [
      "65% cotton, 35% easy-iron",
      "Reinforced collar & cuffs",
      "Stain-release finish",
      "Under ₹499 school essential"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "school",
      "schoolwear",
      "kids",
      "uniform",
      "shirt",
      "white",
      "under 499",
      "under 500",
      "budget"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 93,
    "completeLook": [
      "el-82",
      "el-85",
      "el-68"
    ]
  },
  {
    "id": "el-82",
    "name": "Scholar Pleated School Trousers",
    "brand": "ÉLAN School",
    "category": "Schoolwear",
    "subcategory": "School Bottoms",
    "gender": "Kids",
    "ageGroups": [
      "4–7 years",
      "8–12 years",
      "13–17 years"
    ],
    "price": 499,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Charcoal",
        "hex": "#323232"
      },
      {
        "name": "Heather Grey",
        "hex": "#9A9C9E"
      }
    ],
    "sizes": [
      "4-5Y",
      "6-7Y",
      "8-10Y",
      "11-12Y"
    ],
    "material": "Cotton Rich Twill",
    "occasion": "School",
    "images": [
      "assets/images/catalog/m-trousers-slim.jpg",
      "assets/images/angles/m-trousers-slim__fit.jpg",
      "assets/images/angles/m-trousers-slim__detail.jpg",
      "assets/images/angles/m-trousers-slim__drape.jpg",
      "assets/images/catalog/k-uniform-school.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Adjustable-waist uniform trousers designed to grow comfortably through the school term.",
    "details": [
      "Internal button-elastic waist",
      "Fade-resistant dye",
      "Reinforced knee stitching",
      "Under ₹499 value"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "school",
      "schoolwear",
      "kids",
      "uniform",
      "trousers",
      "under 499",
      "under 500",
      "budget"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 85,
    "completeLook": [
      "el-81",
      "el-85",
      "el-68"
    ]
  },
  {
    "id": "el-83",
    "name": "Little Gala Silk Party Kurta",
    "brand": "ÉLAN Little",
    "category": "Partywear",
    "subcategory": "Kids Ethnic",
    "gender": "Kids",
    "ageGroups": [
      "1–3 years",
      "4–7 years",
      "8–12 years"
    ],
    "price": 1190,
    "compareAt": 1490,
    "discount": 20,
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Ochre",
        "hex": "#C6933B"
      },
      {
        "name": "Wine",
        "hex": "#6B2D38"
      }
    ],
    "sizes": [
      "1-2Y",
      "2-3Y",
      "4-5Y",
      "6-7Y",
      "8-10Y"
    ],
    "material": "Soft Cotton Silk",
    "occasion": "Festive",
    "images": [
      "assets/images/catalog/e-kurta-m.jpg",
      "assets/images/angles/e-kurta-m__fit.jpg",
      "assets/images/angles/e-kurta-m__detail.jpg",
      "assets/images/angles/e-kurta-m__drape.jpg",
      "assets/images/cat-fusion.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Celebration-ready soft cotton-silk festive kurta lined inside with cooling cotton so kids stay happy all evening.",
    "details": [
      "Cotton-silk outer sheen",
      "100% pure cotton inner lining",
      "Snap collar for easy dressing",
      "Weddings & festivals"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "kids",
      "boys",
      "party",
      "partywear",
      "festive",
      "ethnic",
      "kurta",
      "under 1500"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 86,
    "completeLook": [
      "el-85",
      "el-89"
    ]
  },
  {
    "id": "el-84",
    "name": "Little Star Velvet Party Blazer",
    "brand": "ÉLAN Little",
    "category": "Partywear",
    "subcategory": "Kids Blazer",
    "gender": "Kids",
    "ageGroups": [
      "4–7 years",
      "8–12 years"
    ],
    "price": 1590,
    "compareAt": 1990,
    "discount": 20,
    "colors": [
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "4-5Y",
      "6-7Y",
      "8-10Y",
      "11-12Y"
    ],
    "material": "Cotton Velvet",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/m-blazer-dark.jpg",
      "assets/images/angles/m-blazer-dark__fit.jpg",
      "assets/images/angles/m-blazer-dark__detail.jpg",
      "assets/images/angles/m-blazer-dark__drape.jpg",
      "assets/images/catalog/m-editorial-1.jpg"
    ],
    "sizeChartKey": "kids_apparel",
    "description": "Smart tailored kids party jacket with silky lining and easy-move shoulder seams for milestone occasions.",
    "details": [
      "Soft breathable cotton blend",
      "Structured notch lapel",
      "Two front pockets",
      "Party & reception ready"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "kids",
      "boys",
      "party",
      "partywear",
      "blazer",
      "formal",
      "under 2000"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 82,
    "completeLook": [
      "el-77",
      "el-85"
    ]
  },
  {
    "id": "el-85",
    "name": "Junior Black Leather School Shoes",
    "brand": "ÉLAN School",
    "category": "Kids Footwear",
    "subcategory": "School Shoes",
    "gender": "Kids",
    "ageGroups": [
      "4–7 years",
      "8–12 years",
      "13–17 years"
    ],
    "price": 699,
    "compareAt": 899,
    "discount": 22,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "UK 10C",
      "UK 12C",
      "UK 1",
      "UK 3"
    ],
    "material": "Durable Vegan Leather",
    "occasion": "School",
    "images": [
      "assets/images/catalog/f-loafer-black.jpg",
      "assets/images/angles/f-loafer-black__fit.jpg",
      "assets/images/angles/f-loafer-black__detail.jpg",
      "assets/images/angles/f-loafer-black__drape.jpg",
      "assets/images/catalog/f-formal-m.jpg"
    ],
    "sizeChartKey": "footwear_kids",
    "description": "Scuff-resistant cushioned black school shoes with shock-absorbing non-slip sole for active playgrounds.",
    "details": [
      "Easy-wipe scuff-resistant upper",
      "Memory-cushioned insole",
      "Anti-skid rubber sole",
      "Ideal for daily school wear"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "kids",
      "school",
      "schoolwear",
      "shoes",
      "school shoes",
      "footwear",
      "black",
      "under 999"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 95,
    "completeLook": [
      "el-81",
      "el-82",
      "el-68"
    ]
  },
  {
    "id": "el-86",
    "name": "Little Steps Cushioned Sneakers",
    "brand": "ÉLAN Little",
    "category": "Kids Footwear",
    "subcategory": "Kids Sneakers",
    "gender": "Kids",
    "ageGroups": [
      "1–3 years",
      "4–7 years",
      "8–12 years"
    ],
    "price": 799,
    "compareAt": 999,
    "discount": 20,
    "colors": [
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Camel",
        "hex": "#B98D63"
      },
      {
        "name": "Sky Blue",
        "hex": "#99B3C7"
      }
    ],
    "sizes": [
      "UK 6C",
      "UK 8C",
      "UK 10C",
      "UK 12C",
      "UK 1",
      "UK 3"
    ],
    "material": "Breathable Canvas",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/k-shoes-sneaker.jpg",
      "assets/images/angles/k-shoes-sneaker__fit.jpg",
      "assets/images/angles/k-shoes-sneaker__detail.jpg",
      "assets/images/angles/k-shoes-sneaker__drape.jpg",
      "assets/images/catalog/f-sneaker-white.jpg"
    ],
    "sizeChartKey": "footwear_kids",
    "description": "Featherlight flexible sneakers engineered to support growing feet during running, jumps and weekend play.",
    "details": [
      "Zero-pinch rounded toe box",
      "Flexible bend-zone sole",
      "Quick pull-tab heel",
      "Under ₹800 comfort"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "kids",
      "shoes",
      "footwear",
      "sneakers",
      "boys",
      "girls",
      "under 800",
      "under 999"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 93,
    "completeLook": [
      "el-72",
      "el-75",
      "el-68"
    ]
  },
  {
    "id": "el-87",
    "name": "Baby Soft-Sole Mary Janes",
    "brand": "ÉLAN Little",
    "category": "Kids Footwear",
    "subcategory": "Baby Shoes",
    "gender": "Kids",
    "ageGroups": [
      "0–12 months",
      "1–3 years"
    ],
    "price": 399,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      },
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      }
    ],
    "sizes": [
      "UK 6C",
      "UK 8C"
    ],
    "material": "Soft Cotton Suede",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/k-shoes-sneaker.jpg",
      "assets/images/angles/k-shoes-sneaker__fit.jpg",
      "assets/images/angles/k-shoes-sneaker__detail.jpg",
      "assets/images/angles/k-shoes-sneaker__drape.jpg",
      "assets/images/catalog/k-baby-romper.jpg"
    ],
    "sizeChartKey": "footwear_kids",
    "description": "Breathable flexible soft-sole crib & first-walker shoes gentle on delicate infant feet.",
    "details": [
      "Flexible non-slip soft sole",
      "Easy Velcro strap",
      "Breathable padded lining",
      "Under ₹499 baby gift"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "baby",
      "baby clothes",
      "shoes",
      "footwear",
      "under 499",
      "under 500",
      "budget",
      "gift"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 84,
    "completeLook": [
      "el-69",
      "el-78"
    ]
  },
  {
    "id": "el-88",
    "name": "Organic Baby Knit Beanie & Mittens",
    "brand": "ÉLAN Little",
    "category": "Accessories",
    "subcategory": "Baby Accessories",
    "gender": "Kids",
    "ageGroups": [
      "0–12 months",
      "1–3 years"
    ],
    "price": 249,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      },
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Organic Cotton Knit",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/k-girls-dress.jpg",
      "assets/images/angles/k-girls-dress__fit.jpg",
      "assets/images/angles/k-girls-dress__detail.jpg",
      "assets/images/angles/k-girls-dress__drape.jpg",
      "assets/images/catalog/k-toddler-knit.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Cosy chemical-free knitted baby cap and scratch-prevent mittens crafted from breathable combed cotton.",
    "details": [
      "100% organic soft cotton",
      "Stretch-comfort rib cuff",
      "Skin-safe natural dyes",
      "Under ₹299 baby essential"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "baby",
      "accessories",
      "under 299",
      "under 499",
      "under 500",
      "budget",
      "gift",
      "winter"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 88,
    "completeLook": [
      "el-69",
      "el-70"
    ]
  },
  {
    "id": "el-89",
    "name": "Kids Mini Woven Crossbody Bag",
    "brand": "ÉLAN Little",
    "category": "Accessories",
    "subcategory": "Kids Bag",
    "gender": "Kids",
    "ageGroups": [
      "4–7 years",
      "8–12 years"
    ],
    "price": 449,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      },
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Woven Cotton",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/bag-shoulder.jpg",
      "assets/images/angles/bag-shoulder__fit.jpg",
      "assets/images/angles/bag-shoulder__detail.jpg",
      "assets/images/angles/bag-shoulder__drape.jpg",
      "assets/images/catalog/k-clothes-rack.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Sweet miniature everyday bag just right for little outings, party keepsakes and weekend adventures.",
    "details": [
      "Lightweight cotton canvas",
      "Safe magnetic snap",
      "Adjustable crossbody strap",
      "Under ₹499 gift"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "kids",
      "bag",
      "accessories",
      "girls",
      "under 499",
      "under 500",
      "budget",
      "gift"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 78,
    "completeLook": [
      "el-78",
      "el-79"
    ]
  },
  {
    "id": "el-90",
    "name": "Sable Slim Leather Bifold Wallet",
    "brand": "ÉLAN Leather",
    "category": "Accessories",
    "subcategory": "Wallet",
    "gender": "Men",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 499,
    "compareAt": 699,
    "discount": 29,
    "colors": [
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Cognac Tan",
        "hex": "#A4714A"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Full-Grain Vegan Leather",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/a-wallet-leather.jpg",
      "assets/images/angles/a-wallet-leather__fit.jpg",
      "assets/images/angles/a-wallet-leather__detail.jpg",
      "assets/images/angles/a-wallet-leather__drape.jpg",
      "assets/images/prod-belt-detail.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Slim pocket-friendly bifold wallet featuring 6 card slots, dual bill sleeves and RFID shield lining.",
    "details": [
      "RFID-blocking lining",
      "6 card slots + coin flap",
      "Hand-painted clean edges",
      "Gift boxed under ₹499"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "wallet",
      "men",
      "accessories",
      "leather",
      "gift",
      "under 499",
      "under 500",
      "budget"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 92,
    "completeLook": [
      "el-24",
      "el-64"
    ]
  },
  {
    "id": "el-91",
    "name": "Maison Pebbled Mini Satchel",
    "brand": "ÉLAN Bags",
    "category": "Bags",
    "subcategory": "Satchel Bag",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1490,
    "compareAt": 1890,
    "discount": 21,
    "colors": [
      {
        "name": "Taupe",
        "hex": "#9B8977"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Pebbled Vegan Leather",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/bag-tote-brown.jpg",
      "assets/images/angles/bag-tote-brown__fit.jpg",
      "assets/images/angles/bag-tote-brown__detail.jpg",
      "assets/images/angles/bag-tote-brown__drape.jpg",
      "assets/images/catalog/bag-crossbody.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Architectural twin-buckle mini satchel finished with soft brushed gold hardware and detachable strap.",
    "details": [
      "Pebbled structured exterior",
      "24 × 17 × 9 cm",
      "Top handle + crossbody strap",
      "Inner zip pocket"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "bag",
      "handbag",
      "satchel",
      "women",
      "under 1500",
      "office",
      "casual"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 93,
    "completeLook": [
      "el-02",
      "el-08",
      "el-22"
    ]
  },
  {
    "id": "el-92",
    "name": "Saffron Everyday Hobo Bag",
    "brand": "ÉLAN Bags",
    "category": "Bags",
    "subcategory": "Hobo Bag",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1290,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Cognac Tan",
        "hex": "#A4714A"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Soft Vegan Suede",
    "occasion": "Travel",
    "images": [
      "assets/images/catalog/bag-shoulder.jpg",
      "assets/images/angles/bag-shoulder__fit.jpg",
      "assets/images/angles/bag-shoulder__detail.jpg",
      "assets/images/angles/bag-shoulder__drape.jpg",
      "assets/images/catalog/bag-tote-brown.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Slouchy lightweight carryall holding daily essentials with effortless bohemian sophistication.",
    "details": [
      "Soft vegan suede feel",
      "Magnetic top closure",
      "Wide shoulder strap",
      "Travel & campus ready"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "bag",
      "handbag",
      "tote",
      "travel",
      "college",
      "under 1500"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 83,
    "completeLook": [
      "el-04",
      "el-11",
      "el-23"
    ]
  },
  {
    "id": "el-93",
    "name": "Noir Silk-Knot Evening Clutch",
    "brand": "ÉLAN Bags",
    "category": "Bags",
    "subcategory": "Evening Bag",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1690,
    "compareAt": 2190,
    "discount": 23,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "18k Gold",
        "hex": "#C8A35A"
      },
      {
        "name": "Wine",
        "hex": "#6B2D38"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Matte Satin & Chain",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/a-scarf-bag.jpg",
      "assets/images/angles/a-scarf-bag__fit.jpg",
      "assets/images/angles/a-scarf-bag__detail.jpg",
      "assets/images/angles/a-scarf-bag__drape.jpg",
      "assets/images/catalog/bag-handbag-black.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Sculpted evening bag accented with sleek detachable shoulder chain for receptions and gala dinners.",
    "details": [
      "Structured satin exterior",
      "Detachable chain strap",
      "Velvet-lined interior",
      "Fits large phones & essentials"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "bag",
      "clutch",
      "party",
      "partywear",
      "evening",
      "wedding",
      "under 2000"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 84,
    "completeLook": [
      "el-01",
      "el-39",
      "el-66"
    ]
  },
  {
    "id": "el-94",
    "name": "Solace Minimalist Drop Earrings",
    "brand": "ÉLAN Jewels",
    "category": "Jewellery",
    "subcategory": "Drop Earrings",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 299,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "18k Gold",
        "hex": "#C8A35A"
      },
      {
        "name": "Silver",
        "hex": "#C2C4C6"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Hypoallergenic Brass",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/a-jewel-earrings.jpg",
      "assets/images/angles/a-jewel-earrings__fit.jpg",
      "assets/images/angles/a-jewel-earrings__detail.jpg",
      "assets/images/angles/a-jewel-earrings__drape.jpg",
      "assets/images/catalog/a-hoops-gold.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Refined sculpted drop earrings lending quiet luminosity to kurtis, sarees and sleek slip dresses alike.",
    "details": [
      "Anti-tarnish brushed finish",
      "Featherlight comfort",
      "Nickel-free posts",
      "Under ₹299 jewellery"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "jewellery",
      "jewelry",
      "earrings",
      "gold",
      "under 299",
      "under 499",
      "under 500",
      "budget",
      "gift"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 91,
    "completeLook": [
      "el-17",
      "el-26",
      "el-66"
    ]
  },
  {
    "id": "el-95",
    "name": "Celeste Layered Chain Set",
    "brand": "ÉLAN Jewels",
    "category": "Jewellery",
    "subcategory": "Chain Set",
    "gender": "Women",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 449,
    "compareAt": 599,
    "discount": 25,
    "colors": [
      {
        "name": "18k Gold",
        "hex": "#C8A35A"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "18k Gold Plated",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/a-jewel-layered.jpg",
      "assets/images/angles/a-jewel-layered__fit.jpg",
      "assets/images/angles/a-jewel-layered__detail.jpg",
      "assets/images/angles/a-jewel-layered__drape.jpg",
      "assets/images/catalog/a-jewel-necklace.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Stackable 3-piece fine chain trio crafted to layer over crisp poplin shirts, knits and evening dresses.",
    "details": [
      "Anti-tarnish clear coat",
      "3 separable chains",
      "Adjustable lengths",
      "Under ₹499 gifting hit"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "jewellery",
      "jewelry",
      "necklace",
      "gold",
      "under 499",
      "under 500",
      "budget",
      "gift"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 87,
    "completeLook": [
      "el-05",
      "el-08",
      "el-22"
    ]
  },
  {
    "id": "el-96",
    "name": "Vogue Classic Acetate Shades",
    "brand": "ÉLAN Optics",
    "category": "Sunglasses",
    "subcategory": "Wayfarer Shades",
    "gender": "Unisex",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 499,
    "compareAt": 699,
    "discount": 29,
    "colors": [
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Bio-Acetate",
    "occasion": "Travel",
    "images": [
      "assets/images/catalog/a-sunglasses-2.jpg",
      "assets/images/angles/a-sunglasses-2__fit.jpg",
      "assets/images/angles/a-sunglasses-2__detail.jpg",
      "assets/images/angles/a-sunglasses-2__drape.jpg",
      "assets/images/catalog/a-sunglasses-1.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Featherlight square-classic frames offering crisp UV400 glare protection at an accessible everyday price.",
    "details": [
      "100% UV400 protection",
      "Spring comfort hinges",
      "Microfibre pouch included",
      "Unisex fit under ₹499"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "sunglasses",
      "accessories",
      "unisex",
      "summer",
      "under 499",
      "under 500",
      "budget"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 90,
    "completeLook": [
      "el-43",
      "el-02",
      "el-68"
    ]
  },
  {
    "id": "el-97",
    "name": "Aura Classic Minimalist Watch",
    "brand": "ÉLAN Timepieces",
    "category": "Watches",
    "subcategory": "Dress Watch",
    "gender": "Unisex",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1490,
    "compareAt": 1890,
    "discount": 21,
    "colors": [
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Cognac Tan",
        "hex": "#A4714A"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Alloy & Soft Strap",
    "occasion": "Office",
    "images": [
      "assets/images/catalog/a-watch-minimal.jpg",
      "assets/images/angles/a-watch-minimal__fit.jpg",
      "assets/images/angles/a-watch-minimal__detail.jpg",
      "assets/images/angles/a-watch-minimal__drape.jpg",
      "assets/images/catalog/a-watch-leather.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Ultra-slim 38mm everyday dress watch pairing clean monochrome typography with a supple matte strap.",
    "details": [
      "Japanese quartz movement",
      "Ultra-thin 7mm profile",
      "Interchangeable band",
      "Under ₹1,500 timeless gift"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "watch",
      "watches",
      "minimalist",
      "unisex",
      "women",
      "men",
      "under 1500",
      "gift"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 92,
    "completeLook": [
      "el-45",
      "el-08",
      "el-24"
    ]
  },
  {
    "id": "el-98",
    "name": "Noir Velvet Botanical Serum",
    "brand": "ÉLAN Beauty",
    "category": "Beauty & Lifestyle",
    "subcategory": "Skincare",
    "gender": "Unisex",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 799,
    "compareAt": 999,
    "discount": 20,
    "colors": [
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Vitamin C & Squalane",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/beauty-serum.jpg",
      "assets/images/angles/beauty-serum__fit.jpg",
      "assets/images/angles/beauty-serum__detail.jpg",
      "assets/images/angles/beauty-serum__drape.jpg",
      "assets/images/catalog/beauty-cosmetics.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Lightweight botanical radiance serum formulated with vitamin C and plant squalane for a healthy daily glow.",
    "details": [
      "30ml recyclable glass dropper",
      "Dermatologist tested",
      "Cruelty-free vegan formula",
      "Paraben & sulphate free"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "beauty",
      "skincare",
      "serum",
      "lifestyle",
      "gift",
      "under 999",
      "unisex"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 90,
    "completeLook": [
      "el-99",
      "el-100"
    ]
  },
  {
    "id": "el-99",
    "name": "L'Atelier Eau de Parfum 50ml",
    "brand": "ÉLAN Beauty",
    "category": "Beauty & Lifestyle",
    "subcategory": "Fragrance",
    "gender": "Unisex",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1290,
    "compareAt": 1590,
    "discount": 19,
    "colors": [
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Bergamot, Fig & Cedar",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/beauty-perfume.jpg",
      "assets/images/angles/beauty-perfume__fit.jpg",
      "assets/images/angles/beauty-perfume__detail.jpg",
      "assets/images/angles/beauty-perfume__drape.jpg",
      "assets/images/catalog/beauty-serum.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Modern warm-woody unisex eau de parfum opening with sunlit bergamot over soft fig leaf and dry cedar.",
    "details": [
      "Long-lasting 18% oil concentration",
      "50ml glass apothecary bottle",
      "Warm amber & cedar base",
      "Travel & gift ideal"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "perfume",
      "fragrance",
      "beauty",
      "lifestyle",
      "gift",
      "unisex",
      "under 1500"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 94,
    "completeLook": [
      "el-98",
      "el-100"
    ]
  },
  {
    "id": "el-100",
    "name": "Cashmere Satin Lip & Cheek Tint",
    "brand": "ÉLAN Beauty",
    "category": "Beauty & Lifestyle",
    "subcategory": "Makeup",
    "gender": "Women",
    "ageGroups": [
      "13–17 years",
      "18–25 years",
      "26–35 years",
      "36–50 years"
    ],
    "price": 299,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      },
      {
        "name": "Wine",
        "hex": "#6B2D38"
      },
      {
        "name": "Camel",
        "hex": "#B98D63"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Shea & Jojoba",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/beauty-cosmetics.jpg",
      "assets/images/angles/beauty-cosmetics__fit.jpg",
      "assets/images/angles/beauty-cosmetics__detail.jpg",
      "assets/images/angles/beauty-cosmetics__drape.jpg",
      "assets/images/catalog/beauty-lipstick.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Buildable satin cream tint infused with nourishing shea butter for a natural sunlit flush on lips and cheeks.",
    "details": [
      "Vegan nourishing formula",
      "Compact mirror-friendly tube",
      "Long-wearing satin finish",
      "Under ₹299 beauty pick"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "beauty",
      "makeup",
      "lipstick",
      "blush",
      "lifestyle",
      "under 299",
      "under 499",
      "under 500",
      "budget"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 93,
    "completeLook": [
      "el-98",
      "el-99"
    ]
  },
  {
    "id": "el-101",
    "name": "Velvet Matte Everyday Lipstick",
    "brand": "ÉLAN Beauty",
    "category": "Beauty & Lifestyle",
    "subcategory": "Lipstick",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 399,
    "compareAt": 499,
    "discount": 20,
    "colors": [
      {
        "name": "Wine",
        "hex": "#6B2D38"
      },
      {
        "name": "Dusty Rose",
        "hex": "#CEAFA6"
      },
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Vitamin E Matte",
    "occasion": "Party",
    "images": [
      "assets/images/catalog/beauty-lipstick.jpg",
      "assets/images/angles/beauty-lipstick__fit.jpg",
      "assets/images/angles/beauty-lipstick__detail.jpg",
      "assets/images/angles/beauty-lipstick__drape.jpg",
      "assets/images/catalog/beauty-cosmetics.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Weightless single-swipe pigment enriched with vitamin E delivering soft-focus matte colour without dryness.",
    "details": [
      "Full-coverage soft matte",
      "Smudge-resistant 8h wear",
      "Cruelty-free & paraben-free",
      "Under ₹499 party essential"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "beauty",
      "makeup",
      "lipstick",
      "party",
      "under 499",
      "under 500",
      "budget",
      "gift"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 86,
    "completeLook": [
      "el-100",
      "el-99"
    ]
  },
  {
    "id": "el-102",
    "name": "Classic Linen Reversible Belt",
    "brand": "ÉLAN Leather",
    "category": "Belts",
    "subcategory": "Casual Belt",
    "gender": "Unisex",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 399,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      }
    ],
    "sizes": [
      "S/M",
      "M/L",
      "L/XL"
    ],
    "material": "Vegan Leather",
    "occasion": "Everyday",
    "images": [
      "assets/images/prod-belt-detail.jpg",
      "assets/images/angles/prod-belt-detail__fit.jpg",
      "assets/images/angles/prod-belt-detail__detail.jpg",
      "assets/images/angles/prod-belt-detail__drape.jpg",
      "assets/images/catalog/a-wallet-leather.jpg"
    ],
    "sizeChartKey": "belts",
    "description": "Smart twist-buckle reversible belt shifting effortlessly between espresso brown and classic obsidian black.",
    "details": [
      "Two colours in one belt",
      "30mm everyday width",
      "Twist brushed buckle",
      "Under ₹499 wardrobe hack"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "belt",
      "accessories",
      "black",
      "men",
      "women",
      "unisex",
      "under 499",
      "under 500",
      "budget"
    ],
    "isNew": false,
    "bestseller": false,
    "popularity": 87,
    "completeLook": [
      "el-52",
      "el-11",
      "el-44"
    ]
  },
  {
    "id": "el-103",
    "name": "Soft Stretch Cotton Comfort Tee",
    "brand": "ÉLAN Essentials",
    "category": "T-Shirts",
    "subcategory": "Adult Comfort Tee",
    "gender": "Unisex",
    "ageGroups": [
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 399,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      },
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      },
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Supima Cotton",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/cat-men-hero.jpg",
      "assets/images/angles/cat-men-hero__fit.jpg",
      "assets/images/angles/cat-men-hero__detail.jpg",
      "assets/images/angles/cat-men-hero__drape.jpg",
      "assets/images/catalog/w-top-minimal.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Relaxed non-cling Supima cotton tee thoughtfully proportioned for mature adults aged 36 to 50+ seeking effortless breathability.",
    "details": [
      "100% breathable Supima cotton",
      "Relaxed shoulder & armhole",
      "Tagless neck comfort",
      "Under ₹499 50+ essential"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "t-shirt",
      "comfortable",
      "50+",
      "adults over 50",
      "cotton",
      "unisex",
      "under 499",
      "under 500",
      "budget"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 89,
    "completeLook": [
      "el-54",
      "el-15",
      "el-63"
    ]
  },
  {
    "id": "el-104",
    "name": "Heritage Cotton Band Collar Shirt",
    "brand": "ÉLAN Men",
    "category": "Shirts",
    "subcategory": "Band Collar Shirt",
    "gender": "Men",
    "ageGroups": [
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 990,
    "compareAt": 1290,
    "discount": 23,
    "colors": [
      {
        "name": "White",
        "hex": "#F7F6F3"
      },
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      },
      {
        "name": "Navy",
        "hex": "#23304A"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "Pure Khadi-Feel Cotton",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/e-kurta-m.jpg",
      "assets/images/angles/e-kurta-m__fit.jpg",
      "assets/images/angles/e-kurta-m__detail.jpg",
      "assets/images/angles/e-kurta-m__drape.jpg",
      "assets/images/catalog/m-shirt-oxford.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Breezy mandarin-collar everyday shirt tailored in cool textured cotton—ideal for travel, temple visits and relaxed dining.",
    "details": [
      "100% textured handloom-feel cotton",
      "Soft band collar",
      "Chest patch pocket",
      "Easy relaxed fit for 50+"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shirt",
      "cotton",
      "men",
      "50+",
      "adults over 50",
      "comfortable",
      "casual",
      "under 999"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 85,
    "completeLook": [
      "el-54",
      "el-63",
      "el-64"
    ]
  },
  {
    "id": "el-105",
    "name": "Teen Oversized Graphic-Free Hoodie",
    "brand": "ÉLAN Studio",
    "category": "Jackets",
    "subcategory": "Oversized Hoodie",
    "gender": "Unisex",
    "ageGroups": [
      "13–17 years",
      "18–25 years"
    ],
    "price": 990,
    "compareAt": 1290,
    "discount": 23,
    "colors": [
      {
        "name": "Heather Grey",
        "hex": "#9A9C9E"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "material": "Brushed Cotton Fleece",
    "occasion": "Casual",
    "images": [
      "assets/images/catalog/m-hoodie-grey.jpg",
      "assets/images/angles/m-hoodie-grey__fit.jpg",
      "assets/images/angles/m-hoodie-grey__detail.jpg",
      "assets/images/angles/m-hoodie-grey__drape.jpg",
      "assets/images/catalog/u-hoodie-rack.jpg"
    ],
    "sizeChartKey": "men_tops",
    "description": "Clean minimalist drop-shoulder hoodie tailored without loud prints for teens and college creatives.",
    "details": [
      "Heavyweight soft fleece",
      "Dropped streetwear shoulder",
      "Unisex inclusive sizing",
      "Under ₹999 campus pick"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "hoodie",
      "teen",
      "college",
      "casual",
      "unisex",
      "under 999",
      "winter"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 91,
    "completeLook": [
      "el-52",
      "el-60",
      "el-68"
    ]
  },
  {
    "id": "el-106",
    "name": "Heritage Block-Print Cotton Saree",
    "brand": "ÉLAN Heritage",
    "category": "Sarees",
    "subcategory": "Printed Saree",
    "gender": "Women",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1890,
    "compareAt": null,
    "discount": 0,
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F2ECE1"
      },
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      },
      {
        "name": "Camel",
        "hex": "#B98D63"
      }
    ],
    "sizes": [
      "One Size"
    ],
    "material": "Mul Cotton",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/e-saree-1.jpg",
      "assets/images/angles/e-saree-1__fit.jpg",
      "assets/images/angles/e-saree-1__detail.jpg",
      "assets/images/angles/e-saree-1__drape.jpg",
      "assets/images/catalog/e-saree-2.jpg"
    ],
    "sizeChartKey": "one_size",
    "description": "Artisanal botanical block-print mul saree offering whisper-soft drape under ₹2,000 for workdays and festive brunches.",
    "details": [
      "100% airy mul cotton",
      "5.5m + unstitched blouse",
      "Natural earth pigments",
      "Cotton saree under ₹2,000"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "saree",
      "cotton",
      "cotton saree",
      "under 2000",
      "ethnic",
      "50+",
      "everyday"
    ],
    "isNew": true,
    "bestseller": true,
    "popularity": 94,
    "completeLook": [
      "el-22",
      "el-60",
      "el-91"
    ]
  },
  {
    "id": "el-107",
    "name": "Classic Comfort Walking Loafers",
    "brand": "ÉLAN Footwear",
    "category": "Footwear",
    "subcategory": "Walking Shoes",
    "gender": "Women",
    "ageGroups": [
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1190,
    "compareAt": 1490,
    "discount": 20,
    "colors": [
      {
        "name": "Espresso",
        "hex": "#3E2C22"
      },
      {
        "name": "Black",
        "hex": "#1B1B1B"
      },
      {
        "name": "Warm Sand",
        "hex": "#CBB8A0"
      }
    ],
    "sizes": [
      "UK 4",
      "UK 5",
      "UK 6",
      "UK 7",
      "UK 8"
    ],
    "material": "Soft Knit & Cushion",
    "occasion": "Everyday",
    "images": [
      "assets/images/catalog/f-loafer-black.jpg",
      "assets/images/angles/f-loafer-black__fit.jpg",
      "assets/images/angles/f-loafer-black__detail.jpg",
      "assets/images/angles/f-loafer-black__drape.jpg",
      "assets/images/catalog/f-sneaker-white.jpg"
    ],
    "sizeChartKey": "footwear_adult",
    "description": "Extra-wide toe box slip-on walking shoes with plush arch cushioning crafted for adults over 50 and daily strolls.",
    "details": [
      "Padded arch support sole",
      "Wide comfort toe box",
      "Non-slip flexible tread",
      "Effortless slip-on entry"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "shoes",
      "footwear",
      "comfortable",
      "walking",
      "50+",
      "adults over 50",
      "women",
      "under 1500"
    ],
    "isNew": false,
    "bestseller": true,
    "popularity": 88,
    "completeLook": [
      "el-15",
      "el-42",
      "el-103"
    ]
  },
  {
    "id": "el-108",
    "name": "Linen Lounge Weekend Set",
    "brand": "ÉLAN Essentials",
    "category": "Tops",
    "subcategory": "Co-ord Set",
    "gender": "Unisex",
    "ageGroups": [
      "18–25 years",
      "26–35 years",
      "36–50 years",
      "50+ years"
    ],
    "price": 1890,
    "compareAt": 2390,
    "discount": 21,
    "colors": [
      {
        "name": "Oatmeal",
        "hex": "#D8CFC2"
      },
      {
        "name": "Cream",
        "hex": "#EAE0CE"
      },
      {
        "name": "Sage",
        "hex": "#A9B4A1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "material": "European Linen Blend",
    "occasion": "Travel",
    "images": [
      "assets/images/prod-linen-rack.jpg",
      "assets/images/angles/prod-linen-rack__fit.jpg",
      "assets/images/angles/prod-linen-rack__detail.jpg",
      "assets/images/angles/prod-linen-rack__drape.jpg",
      "assets/images/cat-essentials.jpg"
    ],
    "sizeChartKey": "women_tops",
    "description": "Relaxed two-piece breathable linen button shirt and drawstring trousers made for effortless flights and home lounging.",
    "details": [
      "55% flax linen, 45% cotton",
      "Unrestricted relaxed drape",
      "Drawstring waist trousers",
      "All-age everyday luxury"
    ],
    "stockStatus": "In Stock",
    "tags": [
      "linen",
      "co-ord",
      "comfortable",
      "travel",
      "50+",
      "unisex",
      "under 2000"
    ],
    "isNew": true,
    "bestseller": false,
    "popularity": 86,
    "completeLook": [
      "el-60",
      "el-23",
      "el-99"
    ]
  }
];

  function formatINR(amount) {
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
  }

  function getLookById(id) {
    return LOOKBOOK.find((l) => l.id === id) || null;
  }

  function getSizeChart(key) {
    return SIZE_CHARTS[key] || SIZE_CHARTS.women_tops;
  }

  window.ELAN_DATA = {
    SIZE_CHARTS,
    CATEGORIES,
    GENDERS,
    AGE_GROUPS,
    OCCASIONS,
    MATERIALS,
    BRANDS,
    PRODUCTS,
    LOOKBOOK,
    formatINR,
    getProductById,
    getLookById,
    getSizeChart,
  };
})();
