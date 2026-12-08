const shopUrl = 'https://dsidd6-yi.myshopify.com/';
/* Product records and imagery imported from the supplied Shopify First Look preview. */
const storeProducts = [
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
  }
];

/* Original Shopify cutout viewports and silhouettes, scaled to their source canvases. */
const catalogCutouts = {
  "petal-drift": {
    "file": "petal-home-phone.webp",
    "width": 1748,
    "height": 2185,
    "viewBox": "395 153 959 1880"
  },
  "petal-drift-airpods": {
    "file": "petal-airpods-gallery-02-closed-front.webp",
    "width": 440,
    "height": 440,
    "viewBox": "20 90 389 244",
    "path": "M98 183 C98 139 119 96 171 95 H326 C375 95 400 128 403 174 L403 251 C402 302 380 328 325 329 H176 C135 329 112 308 103 276 C99 300 89 318 72 326 C46 338 25 312 25 278 C24 245 35 216 51 200 C52 190 54 184 61 184 C66 183 73 185 80 188 Z M56 208 C43 222 35 249 36 276 C36 298 46 317 58 315 C74 313 89 282 92 258 C95 233 83 217 73 211 C67 211 61 210 56 208 Z"
  },
  "petal-drift-airpods-max": {
    "file": "petal-home-max.webp",
    "width": 440,
    "height": 288,
    "viewBox": "17 26 195 229",
    "path": "M114 27 C166 27 201 52 207 100 C210 117 210 139 209 157 C209 196 199 223 174 237 C157 247 135 253 114 253 C83 253 62 244 43 228 C25 211 19 188 19 158 C18 130 21 104 31 82 C47 46 75 28 114 27 Z"
  },
  "orchid-flutter": {
    "file": "orchid-print-home-phone.webp",
    "width": 303,
    "height": 430,
    "viewBox": "69 54 165 324",
    "path": "M104 56 H199 C217 56 231 70 231 89 V340 C231 361 220 374 199 375 H108 C86 375 72 361 72 338 V295 Q78 286 77 278 V248 Q77 240 72 235 V89 C72 71 87 56 104 56 Z"
  },
  "orchid-flutter-airpods": {
    "file": "orchid-print-home-pods.webp",
    "width": 430,
    "height": 215,
    "viewBox": "220 55 201 119",
    "path": "M271 96 C272 73 290 57 313 57 H378 C401 57 418 73 419 99 V132 C419 154 405 173 382 173 H313 C287 173 272 155 270 132 C267 148 260 162 250 170 C235 181 222 165 224 146 C224 128 234 110 242 104 Q250 99 258 104 Z M242 113 C234 124 231 137 232 151 C232 162 238 170 244 165 C254 159 261 144 262 131 C263 119 251 111 242 113 Z"
  },
  "orchid-flutter-airpods-max": {
    "file": "orchid-print-home-max.webp",
    "width": 430,
    "height": 277,
    "viewBox": "13 18 200 237",
    "path": "M113 20 C157 20 187 42 202 78 C210 97 212 124 212 151 C212 184 203 214 182 232 C165 246 142 253 113 253 C90 253 65 246 46 231 C24 212 16 183 16 149 C15 119 22 94 29 75 C41 44 72 21 113 20 Z"
  }
};
