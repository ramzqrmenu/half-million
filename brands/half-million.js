window.BRAND = {
  name: "Half Million",
  langs: ["ar", "en"],
  defaultLang: "ar",
  baseLang: "ar",
  currency: { ar: "ر.س", en: "SAR", symbol: "sar", decimals: 2 },
  colors: { bg: "#f4ede3", fg: "#1d1d1b", ink: "#1d1d1b", muted: "#6f665a", accent: "#23705f", accent2: "#dcebe4", line: "rgba(29,29,27,.1)" },
  fonts: {},
  fontFace: [
    { family: "Cairo", file: "Cairo-Regular.ttf", weight: 400, role: "both" },
    { family: "Cairo", file: "Cairo-SemiBold.ttf", weight: 600 },
    { family: "Cairo", file: "Cairo-Bold.ttf", weight: 700 },
    { family: "Cairo", file: "Cairo-ExtraBold.ttf", weight: 800 }
  ],

  contact: {
    instagram: "halfmillion_sa",
    tiktok: "halfmillion_sa",
    phone: "+966 9200 16232",
    address: { ar: "3043 طريق الأمير محمد بن عبدالعزيز، العليا، الرياض 12313", en: "3043 Prince Muhammad Bin Abdulaziz Rd, Al Olaya, Riyadh 12313" },
    mapsUrl: "https://maps.google.com/?cid=10392677003282101248",
    rating: { score: "4.2", count: 11831 },
    hours: { ar: [["كل الأيام", "24 ساعة"]], en: [["Every day", "24 hours"]] }
  },

  menu: {
    "hot": [
      ["سجنتشر", "12-15", "Signature", "signature.webp", {"ar": "عادي 12 · كبير 15", "en": "Regular 12 · Large 15"}, "135-180"],
      ["قهوة مقطرة برازيلية", "7-10", "Brazilian Drip Coffee", "drip.webp", {"ar": "عادي 7 · كبير 10", "en": "Regular 7 · Large 10"}],
      ["قهوة مقطرة إثيوبية", "9-12", "Ethiopian Drip Coffee", "drip.webp", {"ar": "عادي 9 · كبير 12", "en": "Regular 9 · Large 12"}],
      ["كابتشينو", "10-13", "Cappuccino", "cappuccino.webp", {"ar": "عادي 10 · كبير 13", "en": "Regular 10 · Large 13"}, "105-140"],
      ["لاتيه", "10-13", "Latte", "latte.webp", {"ar": "عادي 10 · كبير 13", "en": "Regular 10 · Large 13"}, "105-140"],
      ["فلات وايت", 10, "Flat White", "flat-white.webp", null, 60],
      ["هوت تشوكلت", "16-19", "Hot Chocolate", "hot-chocolate.webp", {"ar": "عادي 16 · كبير 19", "en": "Regular 16 · Large 19"}, "405-540"],
      ["أمريكانو", "10-13", "Americano", "americano.webp", {"ar": "عادي 10 · كبير 13", "en": "Regular 10 · Large 13"}],
      ["إسبرسو", 8, "Espresso", "espresso.webp", null],
      ["كورتادو", 10, "Cortado", "cortado.webp", {"ar": "يحتوي على صويا", "en": "Contains soya"}, 35],
      ["بيكولو", 10, "Piccolo", "cortado.webp", {"ar": "يحتوي على صويا", "en": "Contains soya"}, 35]
    ],
    "cold": [
      ["آيسد سجنتشر", "14-18", "Iced Signature", "iced-signature.webp", {"ar": "عادي 14 · كبير 18", "en": "Regular 14 · Large 18"}, "135-180"],
      ["سيريل لاتيه", "16-20", "Cereal Latte", "cereal-latte.webp", {"ar": "عادي 16 · كبير 20 — يحتوي على مكسرات وحبوب", "en": "Regular 16 · Large 20 — Contains nuts & seeds"}, "217-290"],
      ["ماتشا فراولة", "16-20", "Strawberry Matcha", "strawberry-matcha.webp", {"ar": "عادي 16 · كبير 20", "en": "Regular 16 · Large 20"}, "220-270"],
      ["ماتشا لاتيه", "16-20", "Matcha Latte", "matcha.webp", {"ar": "عادي 16 · كبير 20", "en": "Regular 16 · Large 20"}, "127-170"],
      ["آيسد تي باشن فروت", "14-18", "Passion Fruit Iced Tea", "passion.webp", {"ar": "عادي 14 · كبير 18", "en": "Regular 14 · Large 18"}, "110-130"],
      ["آيسد لاتيه", "12-16", "Iced Latte", "iced-latte.webp", {"ar": "عادي 12 · كبير 16", "en": "Regular 12 · Large 16"}, "105-140"],
      ["آيسد أمريكانو", "12-16", "Iced Americano", "iced-americano.webp", {"ar": "عادي 12 · كبير 16", "en": "Regular 12 · Large 16"}],
      ["آيسد تشوكلت", "14-18", "Iced Chocolate", "iced-chocolate.webp", {"ar": "عادي 14 · كبير 18", "en": "Regular 14 · Large 18"}, "325-442"],
      ["كركديه", "14-18", "Iced Hibiscus", "hibiscus.webp", {"ar": "عادي 14 · كبير 18", "en": "Regular 14 · Large 18"}],
      ["قهوة مقطرة برازيلية باردة", "7-10", "Iced Brazilian Drip Coffee", "iced-drip.webp", {"ar": "عادي 7 · كبير 10", "en": "Regular 7 · Large 10"}],
      ["قهوة مقطرة إثيوبية باردة", "9-12", "Iced Ethiopian Drip Coffee", "iced-drip.webp", {"ar": "عادي 9 · كبير 12", "en": "Regular 9 · Large 12"}],
      ["كولد برو", 14, "Cold Brew", "cold-brew.webp", null],
      ["مياه بيرين", 5, "Berain Water", "water.webp", null]
    ],
    "sandwich": [
      ["ساندويتش دجاج", 16, "Chicken Sandwich", "chicken.webp", null, 330],
      ["ساندويتش حلومي", 16, "Halloumi Sandwich", "halloumi.webp", null, 400],
      ["ساندويتش تونة", 16, "Tuna Sandwich", "tuna.webp", {"ar": "يحتوي على سمسم", "en": "Contains sesame"}, 380]
    ],
    "icecream": [
      ["كوفي كرنش", 18, "Coffee Crunch", "coffee-crunch.webp", {"ar": "يحتوي على مكسرات وسمسم", "en": "Contains nuts & sesame"}, 513],
      ["أفوقاتو", 15, "Affogato", "affogato.webp", null, 186],
      ["آيسكريم تشوكلت", 14, "Chocolate Ice Cream", "chocolate-ice.webp", {"ar": "يحتوي على مكسرات وصويا", "en": "Contains nuts & soya"}, 266]
    ],
    "dessert": [
      ["تراميسو بيكان", 14, "Tiramisu Pecan", "tiramisu.webp", {"ar": "يحتوي على مكسرات", "en": "Contains nuts"}, 280],
      ["بودينق تشوكلت", 14, "Chocolate Pudding", "pudding.webp", {"ar": "يحتوي على مكسرات وصويا", "en": "Contains nuts & soya"}, 530],
      ["براونيز", 12, "Brownies", "brownies.webp", {"ar": "يحتوي على مكسرات وصويا", "en": "Contains nuts & soya"}, 313],
      ["كراميل بايتس", 12, "Caramel Bites", "caramel-bites.webp", {"ar": "يحتوي على صويا", "en": "Contains soya"}, 260],
      ["كوكيز", 10, "Cookies", "cookies.webp", {"ar": "يحتوي على مكسرات وصويا", "en": "Contains nuts & soya"}, 230]
    ]
  },

  qr: {
    theme: "clean",
    feedback: {},
    defaultView: "list",
    hideCount: true,
    imgDir: "sq/", thumbDir: "sq/t/",
    cover: "cover-2.webp",
    coverRatio: "1/1",
    logo: "logo.svg",
    title: { ar: "هاف مليون", en: "Half Million" },
    subtitle: { ar: "قهوة مختصة · العليا، الرياض", en: "Specialty Coffee · Al Olaya, Riyadh" },
    note: { ar: "تنبيه الحساسية: جميع المنتجات تحتوي على الجلوتين والحليب والبيض. · تصميم تجريبي غير رسمي", en: "Allergy notice: all products contain gluten, milk and eggs. · Unofficial concept design" },
    cats: [
      { ar: "مشروبات حارّة", en: "Hot Drinks", from: ["hot"], icon: "signature.webp" },
      { ar: "مشروبات باردة", en: "Cold Drinks", from: ["cold"], icon: "matcha.webp" },
      { ar: "ساندويتشات", en: "Sandwiches", from: ["sandwich"], icon: "chicken.webp" },
      { ar: "آيسكريم", en: "Ice Cream", from: ["icecream"], icon: "coffee-crunch.webp" },
      { ar: "الحلى", en: "Desserts", from: ["dessert"], icon: "brownies.webp" }
    ]
  },
  footerNote: "Konsept çalışma — markayla resmi bağlantısı yoktur."
};
