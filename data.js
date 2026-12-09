// "LumOU DB" (Supabase). The anon key is public by design; writes are blocked by RLS
// except for LumOriUriya@gmail.com.
window.DB = {
  url: "https://hjlxuihsfsmnypzvrpwr.supabase.co",
  key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhqbHh1aWhzZnNtbnlwenZycHdyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMTUwMjMsImV4cCI6MjExMTg5MTAyM30.Y1mDdNGX3MtqXDED7kO2zLrP9juIHU2zxB2YaG1a4V4",
};

// Shop configurations. Pick one with ?shop=<id> (default: first).
// POC: product prices, names and hours are demo values until the shop confirms them.
window.SHOPS = {
  "hanut-zahav": {
    name: "חנות זהב",
    nameEn: "THE GOLD SHOP",
    tagline: "תכשיטי זהב ויהלומים בלב כפר סבא",
    city: "כפר סבא",
    address: "ויצמן 84, כפר סבא",
    phone: "09-766-2535",
    whatsapp: "", // international format, e.g. 972501234567. Empty = phone call button
    hours: [
      ["א׳–ה׳", "9:30–19:30"],
      ["ו׳", "9:30–14:00"],
      ["ש׳", "סגור"],
    ],
    googleRating: 4.7,
    googleReviews: 150,
    mapsQuery: "חנות זהב ויצמן 84 כפר סבא",
    heroTitle: "זהב אמיתי.\nלרגעים שנשארים.",
    heroText: "טבעות אירוסין, טבעות נישואין ותכשיטי זהב ויהלומים — נבחרים ביד, עם ייעוץ אישי בחנות.",
    about:
      "חנות זהב היא חנות תכשיטים משפחתית ברחוב ויצמן בכפר סבא. אצלנו תמצאו זהב 14K ו-18K, יהלומים וטבעות נישואין, וגם תיקונים, הגדלות והתאמות — הכל במקום אחד, עם שירות אישי ובלי לחץ.",
    palette: "noir", // black + gold
    schema: "hanut_zahav", bucket: "hanut-zahav",
    hero: {
      full: true, // the image is the whole hero background
      dark: { img: "img/zahav-hero.jpg", focus: ".54,.76", mfocus: ".6,.47" },
      light: { img: "img/zahav-hero.jpg", focus: ".54,.76", mfocus: ".6,.47" },
    },
  },
  smadar: {
    name: "סמדר תכשיטים",
    nameEn: "SMADAR JEWELRY",
    tagline: "תכשיטי זהב ועיצוב אישי ברעננה",
    city: "רעננה",
    address: "אחוזה 109, רעננה",
    phone: "09-741-9198",
    whatsapp: "",
    hours: [
      ["א׳–ה׳", "9:30–19:30"],
      ["ו׳", "9:30–14:00"],
      ["ש׳", "סגור"],
    ],
    googleRating: 4.5,
    googleReviews: 42,
    mapsQuery: "סמדר תכשיטים אחוזה 109 רעננה",
    heroTitle: "תכשיט שמספר\nאת הסיפור שלך.",
    heroText: "מבחר רחב של תכשיטי זהב ויהלומים, ועיצוב אישי לפי בקשה — ברחוב אחוזה ברעננה.",
    about:
      "סמדר תכשיטים מלווה את רעננה כבר שנים, עם מבחר רחב של תכשיטי זהב ויהלומים ואפשרות לעצב תכשיט אישי מאפס. בואו לראות, למדוד ולהתייעץ.",
    palette: "emerald", // deep emerald + gold
    schema: "smadar", bucket: "smadar",
    hero: {
      dark: { img: "img/dark1.jpg", focus: ".29,.43", mfocus: ".5,.2" },
      light: { img: "img/neck2.jpg", focus: ".3,.7", mfocus: ".6,.34" },
    },
  },
};

// Demo catalog (same for both shops in the POC; each shop will get its own photos).
// Photos: Pexels (free license) — placeholders until the shop's own product shots.
window.PRODUCTS = [
  { id: 1, name: "טבעת טיפה", cat: "rings", img: "img/dark2.jpg", metal: "זהב לבן 18K", stone: "יהלום בחיתוך טיפה, 1.0 קראט", price: 18900, tag: "אירוסין" },
  { id: 2, name: "טבעת סוליטר הילה", cat: "rings", img: "img/dark1.jpg", metal: "זהב לבן 14K", stone: "יהלום מרכזי 0.50 קראט", price: 9800, tag: "רב מכר" },
  { id: 3, name: "טבעת פרח יהלומים", cat: "rings", img: "img/dark4.jpg", metal: "זהב לבן 18K", stone: "יהלומים 2.10 קראט", price: 24500, tag: "פריט יחיד" },
  { id: 4, name: "סט טבעות נישואין", cat: "rings", img: "img/ring1.jpg", metal: "זהב לבן 14K", stone: "יהלומים 0.80 קראט", price: 12400, tag: "נישואין" },
  { id: 5, name: "טבעת חצי נצח", cat: "rings", img: "img/ring2.jpg", metal: "זהב לבן 14K", stone: "יהלומים 0.35 קראט", price: 5600 },
  { id: 6, name: "טבעות שיבוץ עדינות", cat: "rings", img: "img/ring3.jpg", metal: "זהב צהוב ואדום 14K", stone: "יהלומים קטנים", price: 2900, tag: "לשילוב" },
  { id: 7, name: "שרשרת מטבע", cat: "necklaces", img: "img/neck2.jpg", metal: "זהב צהוב 14K", stone: "", price: 1850 },
  { id: 8, name: "שרשראות עדינות עם תליון", cat: "necklaces", img: "img/neck1.jpg", metal: "זהב צהוב 14K", stone: "", price: 1350, tag: "מתנה" },
  { id: 9, name: "שרשרת חבל קלועה", cat: "necklaces", img: "img/neck3.jpg", metal: "זהב צהוב 21K", stone: "", price: 7900 },
  { id: 10, name: "עגילי חישוק קטנים", cat: "earrings", img: "img/ear1.jpg", metal: "זהב צהוב 14K", stone: "", price: 890, tag: "יומיומי" },
  { id: 11, name: "חישוקים וצמיד חוליות", cat: "earrings", img: "img/ear2.jpg", metal: "זהב צהוב 14K", stone: "", price: 3400 },
  { id: 12, name: "צמיד קשיח מפוסל", cat: "bracelets", img: "img/brace1.jpg", metal: "זהב צהוב 21K", stone: "", price: 9600, tag: "חדש" },
];

window.CATEGORIES = [
  { id: "all", label: "הכל" },
  { id: "rings", label: "טבעות", en: "RINGS", img: "img/ring3.jpg" },
  { id: "necklaces", label: "שרשראות", en: "NECKLACES", img: "img/neck2.jpg" },
  { id: "earrings", label: "עגילים", en: "EARRINGS", img: "img/ear1.jpg" },
  { id: "bracelets", label: "צמידים", en: "BRACELETS", img: "img/brace1.jpg" },
];

