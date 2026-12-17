// Tells Bing (and other IndexNow engines such as Yandex, Seznam, Naver) that the
// site's pages changed, so they recrawl right away. Bing results feed Copilot and
// are widely reported to feed ChatGPT search.
//
// Run after each deploy:  node scripts/indexnow.mjs
// The key file public/a451fa896ccc0416079cfd91eea7d9a0.txt must be live on the site.

const HOST = "www.growoora.com";
const KEY = "a451fa896ccc0416079cfd91eea7d9a0";

const sitemap = await fetch(`https://${HOST}/sitemap.xml`).then((r) => r.text());
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error("No URLs found in the sitemap");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${res.status}`);
