// Real Growoora projects shown on /work.
// Keep this factual: no invented follower counts, sales or growth numbers.
// Add real results to `results` only when the client has confirmed them.

export const WORK_FILTERS = [
  { id: "all", label: "All work" },
  { id: "social", label: "Social Media" },
  { id: "web", label: "Websites" },
  { id: "app", label: "Apps" },
  { id: "ai", label: "AI Marketing" },
];

export const workCases = [
  {
    id: "printigo",
    filter: "app",
    visual: "printigo",
    brand: "Printigo",
    kind: "Android App · Live on Google Play",
    title: "A pocket POS that prints bills over Bluetooth",
    summary:
      "We designed, built and launched Printigo, our own offline-first billing app that turns any Android phone into a point of sale for shops, cafés and grocery stores.",
    scope: [
      "Product design and billing flow UX",
      "Android app development, offline-first",
      "Bluetooth printing to 58 mm and 80 mm ESC/POS thermal printers",
      "GST-ready bill designer with Modern, Retail and Café templates",
      "Khata / Udhar credit ledger with WhatsApp reminders",
      "Google Drive backup and Excel import / export",
    ],
    tags: ["Works offline", "WhatsApp PDF bills", "UPI QR on receipts", "Daily sales analytics"],
    link: { label: "View on Google Play", href: "https://play.google.com/store/apps/details?id=com.growoora.printigo" },
  },
  {
    id: "dailyiconic-web",
    filter: "web",
    visual: "iconicWeb",
    brand: "ICONIC CLOTHS",
    kind: "E-commerce Website · dailyiconic.com",
    title: "A streetwear store built around the drop",
    summary:
      "We designed and developed dailyiconic.com, the online store for ICONIC CLOTHS, a premium streetwear label from Gandhinagar, Gujarat.",
    scope: [
      "UI / UX design with a dark, editorial streetwear look",
      "E-commerce development: shop, collections, cart and checkout",
      "Category pages for oversized tees, graphic tees and essentials",
      "Interactive “The Craft” fabric and garment breakdown",
      "Mobile-first, fully responsive build",
    ],
    tags: ["Product & collection pages", "Secure payments", "Collections & drops", "Mobile-first"],
    link: { label: "Visit dailyiconic.com", href: "https://dailyiconic.com" },
  },
  {
    id: "dailyiconic-insta",
    filter: "social",
    visual: "iconicInsta",
    brand: "Daily Iconic",
    kind: "Instagram Marketing · @dailyiconic",
    title: "Turning a streetwear label into a feed worth following",
    summary:
      "We handle Instagram marketing for Daily Iconic, the social home of ICONIC CLOTHS, so every new drop is seen, shared and shopped.",
    scope: [
      "Content strategy and posting calendar",
      "Reels, carousels and product creatives",
      "Launch campaigns for new drops and collections",
      "Captions, hashtags and community management",
    ],
    tags: ["Reels", "Product creatives", "Drop campaigns", "Community"],
    link: { label: "See @dailyiconic", href: "https://www.instagram.com/dailyiconic/" },
  },
  {
    id: "aerdronefilms",
    filter: "social",
    visual: "aerReel",
    brand: "Aer Drone Films",
    kind: "Instagram Marketing · @aerdronefilms",
    title: "Aerial footage, cut for the scroll",
    summary:
      "We handle Instagram marketing for Aer Drone Films, shaping their aerial cinematography into reels and posts that show off the craft and help win new shoots.",
    scope: [
      "Profile positioning and content strategy",
      "Vertical reel edits from aerial footage",
      "Posting schedule, captions and hashtags",
      "Audience growth and engagement",
    ],
    tags: ["Aerial reels", "Short-form video", "Brand presence", "Engagement"],
    link: { label: "See @aerdronefilms", href: "https://www.instagram.com/aerdronefilms/" },
  },
  {
    id: "ai-marketing",
    filter: "ai",
    visual: "aiStudio",
    brand: "AI Marketing",
    kind: "Ongoing Service",
    title: "Marketing for AI products, made faster with AI",
    summary:
      "We market AI tools, apps and services, and we use AI across our own workflow to plan, write and produce campaign creatives faster without losing the brand’s voice.",
    scope: [
      "Go-to-market and launch campaigns for AI products",
      "Explainer content that makes AI easy to understand",
      "AI-assisted ad copy, visuals and short-form video",
      "Performance testing across many creative variations",
    ],
    tags: ["Launch strategy", "AI creatives", "Explainers", "Ad testing"],
    link: { label: "Talk about your AI product", href: "/contact" },
  },
];

// Short proof points for the hero. Facts only.
export const workProof = [
  { id: "printigo", label: "Live on Google Play", value: "Printigo" },
  { id: "dailyiconic-web", label: "Live website", value: "dailyiconic.com" },
  { id: "dailyiconic-insta", label: "Instagram brands managed", value: "2 pages" },
  { id: "ai-marketing", label: "Ongoing service", value: "AI Marketing" },
];
