const shopUrl = 'https://zozolab.myshopify.com/';
/* Product records and imagery imported from the supplied Shopify First Look preview. */
const storeProducts = [
  {
    "id": "silent-pine",
    "shopifyHandle": "silent-pine",
    "name": "Silent Pine",
    "category": "cases",
    "price": 34.99,
    "image": "assets/products/originals/brand-card-silent-pine.webp",
    "models": [
      "iPhone 17 Pro",
      "iPhone Duo",
      "iPhone 18 Pro Max",
      "iPhone 18 Pro",
      "iPhone 17 Pro Max",
      "iPhone Air",
      "iPhone 17",
      "iPhone 16 Pro Max",
      "iPhone 16 Pro",
      "iPhone 16 Plus",
      "iPhone 16",
      "iPhone 15 Pro Max",
      "iPhone 15 Pro",
      "iPhone 15 Plus",
      "iPhone 15",
      "iPhone 14 Pro Max",
      "iPhone 14 Pro",
      "iPhone 14 Plus",
      "iPhone 14",
      "iPhone 13 Pro Max",
      "iPhone 13 Pro",
      "iPhone 13",
      "iPhone 13 mini",
      "iPhone 12 Pro Max",
      "iPhone 12 Pro",
      "iPhone 12",
      "iPhone 12 mini",
      "iPhone 11 Pro Max",
      "iPhone 11 Pro",
      "iPhone 11",
      "Galaxy S26",
      "Galaxy S26 Plus",
      "Galaxy S26 Ultra"
    ]
  },
  {
    "id": "midnight-plum",
    "shopifyHandle": "midnight-plum",
    "name": "Midnight Plum",
    "category": "cases",
    "price": 34.99,
    "image": "assets/products/originals/brand-card-midnight-plum.png",
    "models": [
      "iPhone 17 Pro",
      "iPhone Duo",
      "iPhone 18 Pro Max",
      "iPhone 18 Pro",
      "iPhone 17 Pro Max",
      "iPhone Air",
      "iPhone 17",
      "iPhone 16 Pro Max",
      "iPhone 16 Pro",
      "iPhone 16 Plus",
      "iPhone 16",
      "iPhone 15 Pro Max",
      "iPhone 15 Pro",
      "iPhone 15 Plus",
      "iPhone 15",
      "iPhone 14 Pro Max",
      "iPhone 14 Pro",
      "iPhone 14 Plus",
      "iPhone 14",
      "iPhone 13 Pro Max",
      "iPhone 13 Pro",
      "iPhone 13",
      "iPhone 13 mini",
      "iPhone 12 Pro Max",
      "iPhone 12 Pro",
      "iPhone 12",
      "iPhone 12 mini",
      "iPhone 11 Pro Max",
      "iPhone 11 Pro",
      "iPhone 11",
      "Galaxy S26",
      "Galaxy S26 Plus",
      "Galaxy S26 Ultra"
    ]
  },
  {
    "id": "orchid-flutter",
    "shopifyHandle": "orchid-print",
    "name": "Orchid Flutter",
    "category": "cases",
    "price": 34.99,
    "description": "Cream orchids with soft pink centers bloom across a deep cobalt background on the Orchid Flutter phone case. The floral design is applied with dye-sublimation printing.",
    "series": "eastern",
    "image": "assets/products/originals/orchid-suite-iphone-17-pro-01-white-background.webp",
    "images": [
      "assets/products/originals/orchid-suite-iphone-17-pro-01-white-background.webp",
      "assets/products/originals/orchid-suite-iphone-17-pro-02-studio-hero.webp",
      "assets/products/originals/orchid-suite-iphone-17-pro-03-orchid-print.webp",
      "assets/products/originals/orchid-suite-iphone-17-pro-04-lifestyle.webp",
      "assets/products/originals/orchid-suite-iphone-17-pro-05-camera-opening.webp"
    ],
    "viewLabels": [
      "Product",
      "Studio",
      "Print detail",
      "Lifestyle",
      "Camera detail"
    ],
    "models": [
      "iPhone 17 Pro",
      "iPhone 17 Pro Max",
      "iPhone Air",
      "iPhone 17",
      "iPhone 16 Plus",
      "iPhone 15 Pro Max",
      "iPhone 14 Pro",
      "iPhone 14",
      "iPhone 13 Pro Max",
      "iPhone 13 Pro",
      "iPhone 13",
      "iPhone 12 Pro Max",
      "iPhone 12",
      "iPhone 12 mini",
      "iPhone 11",
      "iPhone 12 Pro",
      "iPhone 18 Pro",
      "iPhone 18 Pro Max",
      "iPhone 16 Pro Max",
      "iPhone 16 Pro",
      "iPhone 16",
      "iPhone 15 Pro",
      "iPhone 15 Plus",
      "iPhone 15",
      "iPhone 14 Pro Max",
      "iPhone 14 Plus",
      "iPhone 13 mini",
      "iPhone 11 Pro Max",
      "iPhone 11 Pro"
    ],
    "colors": [
      "Cobalt / Cream / Pink"
    ],
    "detail": "Dye-sublimation printed phone case.",
    "status": "Design preview. Images are AI-assisted product renders. Ordering is unavailable."
  },
  {
    "id": "orchid-flutter-airpods",
    "shopifyHandle": "orchid-print-airpods-case",
    "name": "Orchid Flutter AirPods Case",
    "category": "earbuds",
    "price": 29.99,
    "description": "Cream orchids with pink centers wrap around a deep cobalt charging-case cover. The listing is for the cover; earbuds and the charging case are shown for fit.",
    "series": "eastern",
    "image": "assets/products/originals/orchid-suite-airpods-pro-2-01-white-background.webp",
    "images": [
      "assets/products/originals/orchid-suite-airpods-pro-2-01-white-background.webp",
      "assets/products/originals/orchid-suite-airpods-pro-2-02-studio-hero.webp",
      "assets/products/originals/orchid-suite-airpods-pro-2-03-open-front.webp",
      "assets/products/originals/orchid-suite-airpods-pro-2-04-lifestyle.webp",
      "assets/products/originals/orchid-suite-airpods-pro-2-05-closed-rear.webp"
    ],
    "viewLabels": [
      "Product",
      "Studio",
      "Open view",
      "Lifestyle",
      "Rear view"
    ],
    "models": [
      "AirPods (1st generation)",
      "AirPods (2nd generation)",
      "AirPods (3rd generation)",
      "AirPods (4th generation)",
      "AirPods Pro (1st generation)",
      "AirPods Pro (2nd generation)"
    ],
    "colors": [
      "Cobalt / Cream / Pink"
    ],
    "detail": "Dye-sublimation printed AirPods case cover.",
    "status": "Design preview. Images are AI-assisted product renders. Ordering is unavailable."
  },
  {
    "id": "orchid-flutter-airpods-max",
    "shopifyHandle": "orchid-print-airpods-max-covers",
    "name": "Orchid Flutter AirPods Max Covers",
    "category": "earbuds",
    "price": 39.99,
    "description": "A matching pair of left and right outer ear cup covers for AirPods Max. Cream orchids and soft pink accents sit against a deep cobalt background. AirPods Max headphones are shown for illustration.",
    "series": "eastern",
    "image": "assets/products/originals/orchid-suite-airpods-max-01-white-background.webp",
    "images": [
      "assets/products/originals/orchid-suite-airpods-max-01-white-background.webp",
      "assets/products/originals/orchid-suite-airpods-max-02-installed.webp",
      "assets/products/originals/orchid-suite-airpods-max-03-installed-side.webp",
      "assets/products/originals/orchid-suite-airpods-max-04-exposed-controls.webp",
      "assets/products/originals/orchid-suite-airpods-max-05-exposed-charging-port.webp"
    ],
    "viewLabels": [
      "Pair",
      "Installed",
      "Side view",
      "Controls",
      "Charging port"
    ],
    "models": [
      "AirPods Max"
    ],
    "colors": [
      "Cobalt / Cream / Pink"
    ],
    "detail": "Dye-sublimation printed outer ear cup covers. Left and right pair.",
    "status": "Design preview. Images are AI-assisted product renders. Ordering is unavailable."
  },
  {
    "id": "petal-drift",
    "shopifyHandle": "petal-drift",
    "name": "Petal Drift",
    "category": "cases",
    "price": 34.99,
    "description": "Broad blue petals sweep across a warm ivory ground. Deep cobalt and softer blue brushstrokes frame the wide rear camera opening.",
    "series": "eastern",
    "image": "assets/products/originals/petal-drift-02-white-background.webp",
    "images": [
      "assets/products/originals/petal-drift-02-white-background.webp",
      "assets/products/originals/petal-drift-01-studio-hero.webp",
      "assets/products/originals/petal-drift-03-floral-detail.webp",
      "assets/products/originals/petal-drift-04-lifestyle.webp",
      "assets/products/originals/petal-drift-05-camera-detail.webp"
    ],
    "viewLabels": [
      "Product",
      "Studio",
      "Print detail",
      "Lifestyle",
      "Camera detail"
    ],
    "models": [
      "iPhone 17 Pro",
      "iPhone 18 Pro Max",
      "iPhone 18 Pro",
      "iPhone 17 Pro Max",
      "iPhone Air",
      "iPhone 17",
      "iPhone 16 Pro Max",
      "iPhone 16 Pro",
      "iPhone 16 Plus",
      "iPhone 16",
      "iPhone 15 Pro Max",
      "iPhone 15 Pro",
      "iPhone 15 Plus",
      "iPhone 15",
      "iPhone 14 Pro Max",
      "iPhone 14 Pro",
      "iPhone 14 Plus",
      "iPhone 14",
      "iPhone 13 Pro Max",
      "iPhone 13 Pro",
      "iPhone 13",
      "iPhone 13 mini",
      "iPhone 12 Pro Max",
      "iPhone 12 Pro",
      "iPhone 12",
      "iPhone 12 mini",
      "iPhone 11 Pro Max",
      "iPhone 11 Pro",
      "iPhone 11"
    ],
    "colors": [
      "Cobalt / Ivory"
    ],
    "detail": "Dye-sublimation printed phone case.",
    "status": "Design preview. Images are AI-assisted product renders. Ordering is unavailable."
  },
  {
    "id": "petal-drift-airpods",
    "shopifyHandle": "petal-drift-airpods-case",
    "name": "Petal Drift AirPods Case",
    "category": "earbuds",
    "price": 29.99,
    "description": "Cobalt-blue petals sweep across warm ivory on the Petal Drift case cover. Broad strokes and fine stems give the floral print a painterly look. This listing is for the charging-case cover. AirPods and the Apple charging case are shown for fit.",
    "series": "eastern",
    "image": "assets/products/originals/petal-airpods-gallery-02-closed-front.webp",
    "images": [
      "assets/products/originals/petal-airpods-gallery-02-closed-front.webp",
      "assets/products/originals/petal-airpods-gallery-01-studio-hero.webp",
      "assets/products/originals/petal-airpods-gallery-03-open-front.webp",
      "assets/products/originals/petal-airpods-gallery-04-linen-lifestyle.webp",
      "assets/products/originals/petal-airpods-gallery-05-closed-rear.webp"
    ],
    "viewLabels": [
      "Product",
      "Studio",
      "Open view",
      "Lifestyle",
      "Rear view"
    ],
    "models": [
      "AirPods (1st generation)",
      "AirPods (2nd generation)",
      "AirPods (3rd generation)",
      "AirPods (4th generation)",
      "AirPods Pro (1st generation)",
      "AirPods Pro (2nd generation)"
    ],
    "colors": [
      "Cobalt / Ivory"
    ],
    "detail": "Dye-sublimation printed AirPods case cover.",
    "status": "Design preview. Images are AI-assisted product renders. Ordering is unavailable."
  },
  {
    "id": "petal-drift-airpods-max",
    "shopifyHandle": "petal-drift-airpods-max-covers",
    "name": "Petal Drift AirPods Max Covers",
    "category": "earbuds",
    "price": 39.99,
    "description": "Cobalt-blue petals sweep across a warm ivory background on the Petal Drift ear cup covers for AirPods Max. Includes one left and one right outer ear cup cover. AirPods Max headphones are shown for illustration and sold separately.",
    "series": "eastern",
    "image": "assets/products/originals/petal-max-gallery-02-white-background-pair.webp",
    "images": [
      "assets/products/originals/petal-max-gallery-02-white-background-pair.webp",
      "assets/products/originals/petal-max-gallery-01-installed-hero.webp",
      "assets/products/originals/petal-max-gallery-03-installed-side.webp",
      "assets/products/originals/petal-max-gallery-04-exposed-controls.webp",
      "assets/products/originals/petal-max-gallery-05-exposed-charging-port.webp"
    ],
    "viewLabels": [
      "Pair",
      "Installed",
      "Side view",
      "Controls",
      "Charging port"
    ],
    "models": [
      "AirPods Max"
    ],
    "colors": [
      "Cobalt / Ivory"
    ],
    "detail": "Dye-sublimation printed outer ear cup covers. Left and right pair.",
    "status": "Design preview. Images are AI-assisted product renders. Ordering is unavailable."
  }
];

/* Original Shopify cutout viewports and silhouettes, scaled to their source canvases. */
const catalogCutouts = {
  "silent-pine": {"file":"brand-card-silent-pine.webp","width":477,"height":938,"viewBox":"0 0 477 938"},
  "midnight-plum": {
    "file": "brand-card-midnight-plum.png",
    "width": 1600,
    "height": 1600,
    "viewBox": "436 84 729 1433",
    "path": "M585 95 L566 98 L535 108 L514 119 L494 134 L478 151 L463 174 L451 205 L446 232 L446 526 L450 537 L446 547 L446 689 L447 705 L451 708 L446 720 L446 872 L461 895 L466 911 L466 1103 L461 1121 L446 1150 L446 1373 L455 1408 L466 1431 L477 1447 L494 1465 L518 1483 L539 1494 L564 1501 L592 1505 L731 1505 L991 1504 L1023 1501 L1047 1496 L1065 1490 L1085 1480 L1113 1459 L1135 1430 L1143 1413 L1151 1385 L1152 1364 L1154 1359 L1154 756 L1149 743 L1154 738 L1154 509 L1150 506 L1150 503 L1154 492 L1154 481 L1150 469 L1154 465 L1154 401 L1150 396 L1154 385 L1154 233 L1152 232 L1149 209 L1142 186 L1135 171 L1121 150 L1102 131 L1077 114 L1049 102 L1019 95 Z"
  },
  "petal-drift": {
    "file": "petal-home-phone.webp",
    "width": 1748,
    "height": 2185,
    "viewBox": "395 153 959 1880"
  },
  "petal-drift-airpods": {
    "file": "petal-drift-airpods-case-transparent-shadow.png",
    "width": 1254,
    "height": 1254,
    "viewBox": "61 261 1099 696"
  },
  "petal-drift-airpods-max": {
    "file": "petal-airpods-max-installed-transparent.png",
    "width": 1280,
    "height": 1280,
    "viewBox": "130 15 965 1215"
  },
  "orchid-flutter": {
    "file": "orchid-print-home-phone.webp",
    "width": 303,
    "height": 430,
    "viewBox": "69 54 165 324",
    "path": "M104 56 H199 C217 56 231 70 231 89 V340 C231 361 220 374 199 375 H108 C86 375 72 361 72 338 V295 Q78 286 77 278 V248 Q77 240 72 235 V89 C72 71 87 56 104 56 Z"
  },
  "orchid-flutter-airpods": {
    "file": "orchid-print-airpods-case-transparent-shadow.png",
    "width": 1000,
    "height": 1000,
    "viewBox": "22 203 909 595"
  },
  "orchid-flutter-airpods-max": {
    "file": "orchid-airpods-max-installed-transparent.png",
    "width": 1280,
    "height": 1280,
    "viewBox": "130 15 965 1215"
  }
};
