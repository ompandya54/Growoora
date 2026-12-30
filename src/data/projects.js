// Home page "Selected work" cards. Real Growoora projects only (see also src/data/work.js).
// `metrics` must be a verifiable fact, never an invented number.
export const projectsData = [
  {
    id: "01",
    title: "Printigo POS & Billing App",
    category: "Android App Development",
    client: "Printigo",
    year: "2026",
    summary:
      "Our offline-first billing app that turns any Android phone into a point of sale. It prints GST-ready bills on Bluetooth thermal printers, shares PDF bills on WhatsApp and keeps a Khata ledger, with Google Drive backup.",
    metrics: "Live on Google Play",
    tech: ["Android", "Bluetooth ESC/POS", "Firebase", "Google Drive Backup"],
    accent: "#8FE63B",
    bgGradient: "from-lime-500/10 via-emerald-500/5 to-transparent",
    image: "/images/printigo/printigo-billing-app.webp",
    link: {
      label: "Get it on Google Play",
      href: "https://play.google.com/store/apps/details?id=com.growoora.printigo",
    },
    // Play Store screenshots (1080x1920, served as 720px WebP). The first
    // three are fanned on the home card; the modal shows all in a slider.
    gallery: [
      { src: "/images/printigo/printigo-billing-app.webp", alt: "Printigo billing app: print bills, grow your business" },
      { src: "/images/printigo/manage-products.webp", alt: "Printigo: manage products and menu items" },
      { src: "/images/printigo/bill-designer.webp", alt: "Printigo: customise your thermal bill design" },
      { src: "/images/printigo/home-dashboard.webp", alt: "Printigo home dashboard with quick access settings" },
      { src: "/images/printigo/business-setup.webp", alt: "Printigo: set up your store profile" },
      { src: "/images/printigo/credit-dues-khata.webp", alt: "Printigo Khata: track customer credit and dues" },
      { src: "/images/printigo/bluetooth-printer-setup.webp", alt: "Printigo: wireless Bluetooth printer setup" },
      { src: "/images/printigo/payment-bill-records.webp", alt: "Printigo: payment and bill records summary" },
    ],
  },
  {
    id: "02",
    title: "dailyiconic.com Streetwear Store",
    category: "E-commerce Website Development",
    client: "ICONIC CLOTHS",
    year: "2026",
    summary:
      "We designed and developed the online store for ICONIC CLOTHS, a premium streetwear label from Gandhinagar: collections, product pages, cart and checkout in a dark, editorial look built mobile-first.",
    metrics: "Live at dailyiconic.com",
    tech: ["UI / UX Design", "E-commerce", "Responsive Build"],
    accent: "#20A85A",
    bgGradient: "from-emerald-500/10 via-teal-500/5 to-transparent",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1200&auto=format&fit=crop",
    link: { label: "Visit dailyiconic.com", href: "https://dailyiconic.com" },
  },
  {
    id: "03",
    title: "Daily Iconic Instagram",
    category: "Social Media Marketing",
    client: "Daily Iconic",
    year: "2026",
    summary:
      "We run Instagram marketing for Daily Iconic, the social home of ICONIC CLOTHS: content calendar, reels, product creatives and launch campaigns for every new drop.",
    metrics: "Ongoing Instagram marketing",
    tech: ["Instagram", "Reels", "Content Strategy"],
    accent: "#8FE63B",
    bgGradient: "from-lime-400/10 via-emerald-400/5 to-transparent",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "04",
    title: "Aer Drone Films Instagram",
    category: "Social Media Marketing",
    client: "Aer Drone Films",
    year: "2026",
    summary:
      "We handle Instagram marketing for Aer Drone Films, turning their aerial cinematography into vertical reels and posts that show off the craft and help win new shoots.",
    metrics: "Ongoing Instagram marketing",
    tech: ["Instagram", "Reel Editing", "Content Strategy"],
    accent: "#20A85A",
    bgGradient: "from-emerald-600/10 via-green-500/5 to-transparent",
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?q=80&w=1200&auto=format&fit=crop",
  },
];
