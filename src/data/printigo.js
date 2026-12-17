// Printigo product content. Facts only: from the app's Product Hunt listing and
// privacy policy. Don't add ratings, download counts or prices that aren't public.

export const PRINTIGO_PLAY_URL = "https://play.google.com/store/apps/details?id=com.growoora.printigo";

export const PRINTIGO_CRUMBS = [
  { name: "Home", path: "/" },
  { name: "Printigo POS App", path: "/printigo" },
];

export const printigoFacts = ["Free to download", "15-day free trial", "Works offline", "Android"];

export const printigoAudiences = [
  { title: "Cafés & tea stalls", text: "Bill fast at the counter, print a slip and move to the next customer." },
  { title: "Restaurants & dhabas", text: "Table bills, held orders and GST receipts from one phone." },
  { title: "Kirana & grocery stores", text: "Item catalogue with stock, quick bills and customer credit." },
  { title: "Bakeries & sweet shops", text: "Product photos, weights and prices ready in a tap." },
  { title: "Retail shops", text: "Professional receipts with your logo, GSTIN and UPI QR." },
  { title: "Food stalls & small outlets", text: "No computer or cash register needed, only a phone and a printer." },
];

export const printigoFeatures = [
  {
    title: "Bluetooth thermal printing",
    text: "Connect any 58 mm or 80 mm ESC/POS Bluetooth thermal printer and print bills in seconds.",
  },
  {
    title: "Offline-first billing",
    text: "Create bills, hold orders and print receipts with no internet. Your shop never stops billing.",
  },
  {
    title: "GST-ready bill designer",
    text: "Modern, Classic Retail and Café & Dining templates with your logo, GST rates, GSTIN and UPI QR code.",
  },
  {
    title: "PDF bills on WhatsApp",
    text: "Send a clean PDF bill or a UPI QR code to your customer on WhatsApp.",
  },
  {
    title: "Khata / Udhar ledger",
    text: "Track customer credit and send payment reminders on WhatsApp.",
  },
  {
    title: "Daily sales analytics",
    text: "Revenue, average order value, hourly trends and cash vs digital payments at a glance.",
  },
  {
    title: "Catalogue & stock",
    text: "Item names, categories, prices, stock levels and product photos in one place.",
  },
  {
    title: "Backup & Excel",
    text: "Back up to Google Drive and import or export your catalogue and GST records with Excel.",
  },
];

export const printigoSteps = [
  { title: "Install & sign in", text: "Download Printigo from Google Play and sign in with your Google account." },
  { title: "Add items & pair printer", text: "Add your items or import them from Excel, then pair your Bluetooth thermal printer." },
  { title: "Start billing", text: "Print GST-ready bills, share them on WhatsApp and watch your daily sales." },
];

export const printigoFaq = [
  {
    question: "What is Printigo?",
    answer:
      "Printigo is an offline-first POS billing app for Android, made by Growoora in Gandhinagar, Gujarat. It turns your phone into a point of sale for shops, cafés and restaurants, and prints bills on Bluetooth thermal printers.",
  },
  {
    question: "Is Printigo free?",
    answer:
      "Printigo is free to download on Google Play and comes with a 15-day free trial, so you can try every feature before you pay. After the trial, continued use needs a subscription. You can see the current plans inside the app.",
  },
  {
    question: "Does Printigo work without internet?",
    answer:
      "Yes. Printigo is offline-first: you can create bills, hold orders and print receipts with no internet connection. When you're online, you can back up your data to Google Drive.",
  },
  {
    question: "Which printers work with Printigo?",
    answer: "Printigo works with 58 mm and 80 mm Bluetooth thermal printers that support ESC/POS commands.",
  },
  {
    question: "Can I make GST bills with Printigo?",
    answer:
      "Yes. Add your GSTIN and tax rates in the bill designer, and Printigo prints GST-ready receipts. You can also add your shop logo and a UPI QR code.",
  },
  {
    question: "Can I send bills to customers on WhatsApp?",
    answer: "Yes. Printigo can share a PDF bill or a UPI QR code with your customer on WhatsApp.",
  },
  {
    question: "Does Printigo have a khata or udhar book?",
    answer:
      "Yes. Printigo has a built-in Khata / Udhar ledger to track customer credit, with payment reminders you can send on WhatsApp.",
  },
  {
    question: "Is Printigo available on iPhone?",
    answer: "Not yet. Printigo is available on Android through Google Play.",
  },
  {
    question: "Can I move my items from another billing app to Printigo?",
    answer:
      "Yes. If you can export your items to a spreadsheet, you can import them into Printigo with Excel import, then pair your printer and start billing.",
  },
];
