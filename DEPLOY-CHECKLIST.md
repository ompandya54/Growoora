# Deploy Checklist (har deploy ke baad)

Site: https://www.growoora.com

## Har deploy ke baad (2 minute)

1. **Live site check karo**: home, /gandhinagar, /printigo aur jo page change kiya wo khul raha hai na.
2. **IndexNow chalao** (Bing, ChatGPT search, Copilot ke liye). VS Code terminal mein, project folder se:

   ```
   node scripts/indexnow.mjs
   ```

   - Ye laptop se chalta hai, par sirf live site + IndexNow se baat karta hai. Dev server (`npm run dev`) on hona zaroori nahi.
   - Output `HTTP 200` ya `202` aaye to done.
   - Pehle deploy, phir script. Deploy se pehle chalaya to purana sitemap jayega.

3. **Naya page ya blog add kiya ho to**: Google Search Console → URL Inspection → us page ka URL paste karo → **Request indexing**.

## Naya page ya blog add karte waqt

- [ ] `src/app/sitemap.js` mein page ka path add karo.
- [ ] Page mein `pageMetadata({ title, description, path, keywords })` use karo (`src/lib/seo.js`).
- [ ] Title mein main keyword + "Growoora" ho, jaise "... in Gandhinagar | Growoora".
- [ ] Important page ho to `public/llms.txt` mein ek line add karo.
- [ ] Kisi existing page se uska link do (footer, services ya related page).
- [ ] Deploy → `node scripts/indexnow.mjs` → Search Console mein Request indexing.

## Ek baar wale kaam (ho gaye to tick karo)

- [x] Google Search Console verify
- [ ] **Admin panel setup** (MongoDB Atlas + Vercel env vars): poora tareeka `ADMIN-SETUP.md` mein. Iske bina live contact form inquiries save nahi karega.
- [ ] Search Console → Sitemaps → `https://www.growoora.com/sitemap.xml` submit
- [ ] Request indexing: `/`, `/gandhinagar`, `/printigo`, `/services`
- [ ] Bing Webmaster Tools (bing.com/webmasters) → "Import from Google Search Console"
- [ ] Google Business Profile (business.google.com)
  - Name: Growoora, category: "Website designer" ya "Internet marketing service"
  - Website: `https://www.growoora.com/gandhinagar`
  - Photos daalo, clients se real reviews mangwao (ICONIC CLOTHS, Aer Drone Films)
- [ ] Directory listings: GoodFirms, Clutch, TechBehemoths, Justdial, IndiaMART, Sulekha, LinkedIn company page
- [ ] Play Store (Printigo): website field mein `https://www.growoora.com/printigo`, description mein "POS billing app", "GST billing", "restaurant billing", "cafe billing", "offline billing"
- [ ] Product Hunt (Printigo) ka link `/printigo` pe karo
- [ ] Footer ke Instagram / LinkedIn placeholder links ko asli handles se replace karo
- [ ] Fake testimonials (`src/data/testimonials.js`) ko asli reviews se replace karo

## Yaad rakhne wali baatein

- **Naam, phone (+91 7016653952) aur city (Gandhinagar, Gujarat) har jagah exactly same** rakho: site, Google Business, directories, Play Store.
- Domain hamesha **www.growoora.com** use karo (growoora.com wahi pe redirect karta hai).
- `public/a451fa896ccc0416079cfd91eea7d9a0.txt` (IndexNow key) **delete mat karna**.
- `public/growoora logo.jpg` sirf favicon ke liye hai, kahi aur use nahi karna.
- Fake stats, reviews ya competitor ke naam site pe mat daalo.
- Ranking mein time lagta hai: "Growoora" brand search 1-3 hafte, badi searches ("web development company Gandhinagar") mahine. Reviews aur blogs se speed badhti hai.

## Blog ideas (baad mein)

- Best billing app for cafés in India
- GST bill mobile se kaise banaye
- Website banane ka kharcha Gandhinagar mein
- Small business ke liye Instagram marketing
