// Brand defaults for this site. Everything brand-specific lives here; the rest of the code is generic.
// The admin panel (admin.html → "הגדרות אתר") stores overrides in <schema>.settings, which win over these
// defaults at load time: logo, business name, phone, WhatsApp, address.
window.BRAND = {
  id: "smadar",
  schema: "smadar",          // Supabase schema: products + settings
  bucket: "smadar",          // storage bucket for product photos and the logo
  langs: ["he", "en", "ru", "ar"],
  logo: { img: "../img/logo-smadar.png", text: "SMADAR" }, // admin upload wins; text is used only when there is no image
  phone: "09-741-9198",
  whatsapp: "",              // international format, e.g. 972501234567; empty = phone call
  mapsQuery: "סמדר תכשיטים אחוזה 109 רעננה",
  rating: { value: 4.5, count: 42 },
  hours: [["sunThu", "9:30–19:30"], ["fri", "9:30–14:00"], ["sat", ""]],
  a11yChecked: "2026-12-10", // date of the last accessibility check (shown in the statement)

  video: {
    desktop: "../video/smadar-hero.mp4", mobile: "../video/smadar-hero-mobile.mp4",
    poster: "../video/smadar-hero-poster.jpg", posterMobile: "../video/smadar-hero-poster-mobile.jpg",
    // where the featured jewel sits in the film: [second, x, y] as fractions of the frame
    hotspots: [{
      pid: 1,
      desktop: [[0,.643,.534],[1,.639,.533],[2,.638,.535],[3,.64,.539],[4,.645,.545],[5,.651,.549],[6,.655,.551],[7,.656,.548],[8,.653,.543],[9,.648,.538],[10,.643,.534]],
      mobile: [[0,.5,.449],[1,.492,.448],[2,.487,.448],[3,.486,.449],[4,.491,.451],[5,.5,.453],[6,.509,.454],[7,.514,.454],[8,.513,.453],[9,.508,.451],[10,.5,.449]],
    }],
  },
  images: {
    cats: { rings: "img/ring3.jpg", necklaces: "img/neck1.jpg", earrings: "img/ear1.jpg", bracelets: "img/brace1.jpg", bridal: "img/ring1.jpg" },
    gifts: "img/neck2.jpg", bespoke: "img/dark4.jpg", boutique: "img/store1.jpg",
    mosaic: ["img/neck1.jpg", "img/ear1.jpg", "img/ring1.jpg", "img/brace1.jpg", "img/ring2.jpg"],
  },

  // brand wording per language; anything here overrides the generic strings in i18n.js
  text: {
    he: {
      name: "סמדר תכשיטים", short: "סמדר", address: "אחוזה 109, רעננה", street: "אחוזה 109", city: "רעננה",
      heroTitle: "הניצוץ שנשאר איתך", heroSub: "קולקציית החורף · <b>בבוטיק באחוזה 109, רעננה</b>",
      boutiqueTitle: "הבוטיק ברעננה", availVal: "בבוטיק, אחוזה 109",
      giftsAlt: "שרשרת זהב עם מטבע", bespokeAlt: "טבעת יהלומים בעבודת יד", boutiqueAlt: "תצוגת תכשיטים בבוטיק",
      a11yContact: "צוות הבוטיק",
    },
    en: {
      name: "Smadar Jewelry", short: "Smadar", address: "109 Ahuza St., Ra'anana", street: "109 Ahuza St.", city: "Ra'anana",
      heroTitle: "The sparkle that stays with you", heroSub: "The Winter Collection · <b>At our boutique, 109 Ahuza St., Ra'anana</b>",
      boutiqueTitle: "The Ra'anana Boutique", availVal: "At the boutique, 109 Ahuza St.",
      giftsAlt: "Gold chain with a coin pendant", bespokeAlt: "Handmade diamond ring", boutiqueAlt: "Jewelry display at the boutique",
      a11yContact: "The boutique team",
    },
    ru: {
      name: "Smadar Jewelry", short: "Смадар", address: "ул. Ахуза 109, Раанана", street: "ул. Ахуза 109", city: "Раанана",
      heroTitle: "Сияние, которое остаётся с вами", heroSub: "Зимняя коллекция · <b>В бутике на ул. Ахуза 109, Раанана</b>",
      boutiqueTitle: "Бутик в Раанане", availVal: "В бутике, ул. Ахуза 109",
      giftsAlt: "Золотая цепочка с монетой", bespokeAlt: "Кольцо с бриллиантами ручной работы", boutiqueAlt: "Витрина украшений в бутике",
      a11yContact: "Команда бутика",
    },
    ar: {
      name: "مجوهرات سمدار", short: "سمدار", address: "شارع أحوزا 109، رعنانا", street: "شارع أحوزا 109", city: "رعنانا",
      heroTitle: "البريق الذي يبقى معك", heroSub: "مجموعة الشتاء · <b>في البوتيك، شارع أحوزا 109، رعنانا</b>",
      boutiqueTitle: "البوتيك في رعنانا", availVal: "في البوتيك، شارع أحوزا 109",
      giftsAlt: "سلسلة ذهبية مع قلادة عملة", bespokeAlt: "خاتم ألماس مصنوع يدويًا", boutiqueAlt: "عرض المجوهرات في البوتيك",
      a11yContact: "فريق البوتيك",
    },
  },

  // translations of the catalog, by product id (the catalog itself is edited in Hebrew in the admin)
  products: {
    en: {
      1: ["Teardrop Ring", "18K white gold", "Pear-cut diamond, 1.0 ct", "Engagement"],
      2: ["Halo Solitaire Ring", "14K white gold", "Center diamond 0.50 ct", "Bestseller"],
      3: ["Diamond Flower Ring", "18K white gold", "Diamonds 2.10 ct", "One of a kind"],
      4: ["Wedding Ring Set", "14K white gold", "Diamonds 0.80 ct", "Wedding"],
      5: ["Half Eternity Ring", "14K white gold", "Diamonds 0.35 ct", ""],
      6: ["Delicate Stacking Rings", "14K yellow and rose gold", "Small diamonds", "Stackable"],
      7: ["Coin Necklace", "14K yellow gold", "", ""],
      8: ["Fine Pendant Necklaces", "14K yellow gold", "", "Gift"],
      9: ["Braided Rope Chain", "21K yellow gold", "", ""],
      10: ["Small Hoop Earrings", "14K yellow gold", "", "Everyday"],
      11: ["Hoops and Link Bracelet", "14K yellow gold", "", ""],
      12: ["Sculpted Cuff", "21K yellow gold", "", "New"],
    },
    ru: {
      1: ["Кольцо «Капля»", "Белое золото 18K", "Бриллиант огранки «груша», 1,0 карат", "Помолвка"],
      2: ["Кольцо-солитер «Ореол»", "Белое золото 14K", "Центральный бриллиант 0,50 карат", "Хит продаж"],
      3: ["Кольцо «Бриллиантовый цветок»", "Белое золото 18K", "Бриллианты 2,10 карат", "Единственный экземпляр"],
      4: ["Набор обручальных колец", "Белое золото 14K", "Бриллианты 0,80 карат", "Свадьба"],
      5: ["Кольцо «Полувечность»", "Белое золото 14K", "Бриллианты 0,35 карат", ""],
      6: ["Тонкие наборные кольца", "Жёлтое и розовое золото 14K", "Мелкие бриллианты", "Для сочетания"],
      7: ["Цепочка с монетой", "Жёлтое золото 14K", "", ""],
      8: ["Тонкие цепочки с подвеской", "Жёлтое золото 14K", "", "Подарок"],
      9: ["Плетёная цепь «Верёвка»", "Жёлтое золото 21K", "", ""],
      10: ["Маленькие серьги-кольца", "Жёлтое золото 14K", "", "На каждый день"],
      11: ["Серьги-кольца и браслет-цепь", "Жёлтое золото 14K", "", ""],
      12: ["Скульптурный жёсткий браслет", "Жёлтое золото 21K", "", "Новинка"],
    },
    ar: {
      1: ["خاتم القطرة", "ذهب أبيض 18 قيراط", "ألماسة بقطع الكمثرى، 1.0 قيراط", "خطوبة"],
      2: ["خاتم سوليتير هالة", "ذهب أبيض 14 قيراط", "ألماسة مركزية 0.50 قيراط", "الأكثر مبيعًا"],
      3: ["خاتم زهرة الألماس", "ذهب أبيض 18 قيراط", "ألماس 2.10 قيراط", "قطعة فريدة"],
      4: ["طقم خواتم الزفاف", "ذهب أبيض 14 قيراط", "ألماس 0.80 قيراط", "زفاف"],
      5: ["خاتم نصف الأبدية", "ذهب أبيض 14 قيراط", "ألماس 0.35 قيراط", ""],
      6: ["خواتم رقيقة متراكبة", "ذهب أصفر ووردي 14 قيراط", "ألماسات صغيرة", "للتنسيق"],
      7: ["سلسلة العملة", "ذهب أصفر 14 قيراط", "", ""],
      8: ["سلاسل رقيقة مع قلادة", "ذهب أصفر 14 قيراط", "", "هدية"],
      9: ["سلسلة حبل مجدولة", "ذهب أصفر 21 قيراط", "", ""],
      10: ["أقراط حلقية صغيرة", "ذهب أصفر 14 قيراط", "", "يومي"],
      11: ["أقراط حلقية وسوار حلقات", "ذهب أصفر 14 قيراط", "", ""],
      12: ["سوار صلب منحوت", "ذهب أصفر 21 قيراط", "", "جديد"],
    },
  },
};
