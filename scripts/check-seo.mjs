import fs from "node:fs";
import path from "node:path";
const root = path.resolve("artifacts/kiminou/dist/public");
const manifest = JSON.parse(fs.readFileSync(path.join(root,"seo-routes.json"),"utf8"));
const sitemap = fs.readFileSync(path.join(root,"sitemap.xml"),"utf8");
const robots = fs.readFileSync(path.join(root,"robots.txt"),"utf8");
const indexable = process.env.SEO_INDEXABLE === "1" || (process.env.SEO_INDEXABLE !== "0" && process.env.VERCEL_ENV === "production");
const errors = [];
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const unique = new Set(manifest.routes.map(r=>r.url));
if (unique.size !== manifest.routes.length) errors.push("Duplicate canonical URLs");
if (new Set(locs).size !== locs.length) errors.push("Duplicate sitemap URLs");
for (const url of locs) if (!unique.has(url)) errors.push("Sitemap has no route: "+url);
for (const route of manifest.routes) {
  if (!locs.includes(route.url)) errors.push("Route absent from sitemap: "+route.url);
  const file = path.join(root,route.loc.replace(/^\//,""),"index.html");
  if (!fs.existsSync(file)) { errors.push("Missing HTML: "+route.loc); continue; }
  const html = fs.readFileSync(file,"utf8");
  if (!html.includes('rel="canonical" href="'+route.url+'"')) errors.push("Wrong canonical: "+route.loc);
  if (!html.includes('name="robots" content="'+(indexable ? "index, follow, max-image-preview:large" : "noindex, nofollow")+'"')) errors.push("Wrong indexing policy: "+route.loc);
  if (!/<h1>[^<]+<\/h1>/.test(html)) errors.push("Missing static heading: "+route.loc);
  for (const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(match[1]); } catch { errors.push("Invalid JSON-LD: "+route.loc); }
  }
  if (route.image && new URL(route.image).origin === manifest.site.url) {
    const asset = path.join(root,decodeURIComponent(new URL(route.image).pathname));
    if (!fs.existsSync(asset)) errors.push("Missing share image: "+route.image);
  }
}
if (indexable && (!robots.includes("Allow: /") || !robots.includes("Sitemap: "+manifest.site.url+"/sitemap.xml"))) errors.push("Production crawler access is blocked or sitemap is missing");
if (!indexable && !robots.includes("Disallow: /")) errors.push("Preview robots policy is not closed");
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("SEO checks passed for "+manifest.routes.length+" canonical routes.");
