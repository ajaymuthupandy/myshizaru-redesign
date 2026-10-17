// All copy, prices and destinations below are taken from the live myshizaru.com homepage.

export const links = {
  home: "/",
  // Same paths as the original WordPress site, now served by this app.
  about: "/about",
  bikram: "/authentic-bikram-beginners-yoga",
  inferno: "/inferno-hot-pilates",
  retreats: "/retreats-and-events",
  blog: "/blog",
  contact: "/contact-shizaru",
  prices: "/#prices",
  schedule: "https://studio-platform-azw.pages.dev/booking?t=shizaru-studio",
  whatsapp: "https://wa.me/6281330844029",
  maps: "https://maps.app.goo.gl/P8teiAA2G2JqmXG29?g_st=com.google.maps.preview.copy",
  email: "mailto:hello@myshizaru.com",
  phone: "tel:+6281330844029",
  instagram: "https://www.instagram.com/myshizaru",
  facebook: "https://www.facebook.com/myshizaru",
  tiktok: "https://www.tiktok.com/@myshizaru",
  designer: "https://tsidigitalsolution.com/",
} as const;

// `short` is the label used in the desktop header bar.
export const navigation = [
  { label: "Home", short: "Home", href: links.home },
  { label: "About", short: "About", href: links.about },
  { label: "Bikram Beginners Yoga", short: "Bikram Yoga", href: links.bikram },
  { label: "Inferno Hot Pilates", short: "Inferno Pilates", href: links.inferno },
  { label: "Retreats, Collaborations & Community", short: "Retreats", href: links.retreats },
  { label: "Blog", short: "Blog", href: links.blog },
  { label: "Contact", short: "Contact", href: links.contact },
] as const;

export const contact = {
  address: ["Jl. Jungutbatu, Lembongan Island,", "Kec. Nusa Penida, Kabupaten Klungkung,", "Bali 80235, Indonesia"],
  email: "hello@myshizaru.com",
  phone: "+62 81330844029",
} as const;

export const passes = [
  { name: "Single Class", price: "180,000" },
  { name: "Visitors 7 Day pass", price: "900,000" },
  { name: "Give it a Go (3 classes)", price: "450,000" },
  { name: "10 Class Pack", price: "1,300,000" },
  { name: "Monthly unlimited", price: "1,800,000" },
  { name: "3 Month unlimited", price: "4,500,000" },
] as const;

export const pricingRules = [
  "Only one Give it a Go per person",
  "KTP 20% Discount on all prices",
  "KITAS Holders receive 20% discount on 3 month pass",
  "Towels IDR20,000 and Mats IDR10,000",
] as const;

export const practices = [
  "Original Bikram hot yoga",
  "26n2 hot yoga",
  "Hot Pilates",
  "Inferno Hot Pilates",
  "Yoga retreats",
  "Yoga Teacher Training",
  "Shala rental",
  "Spiritual health and wellbeing events",
] as const;

export const monkeys = [
  { name: "Mizaru", meaning: "See no evil" },
  { name: "Kikazaru", meaning: "Hear no evil" },
  { name: "Iwazaru", meaning: "Speak no evil" },
  { name: "Shizaru", meaning: "Do no evil" },
] as const;

// Community comments from the original "Island Vibes" section; only spelling corrected.
export const islandVibes = [
  {
    title: "Cool",
    quote: "Can’t wait for the opening, Nusa Lembongan needs Hot Yoga",
  },
  {
    title: "Looking forward",
    quote:
      "I practise Inferno Hot Pilates, in Bali, looking forward to being able to keep up my practice when having a sneaky long weekend away on Nusa Lembongan",
  },
  {
    title: "Wanna teach",
    quote:
      "Gabi Walters created an amazing Pilates modality when she created Inferno, I did my teacher training in Las Vegas at her studio, maybe I can teach some classes at Shizaru?",
  },
  {
    title: "Perfect",
    quote:
      "As a guy, and a surfer I thought hot Pilates was aimed at the females. I practice regularly and my core strength is so much better, and so is my board riding",
  },
] as const;
