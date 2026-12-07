# Technical search recovery — 2026-12-06

The production repository retained staging noindex in the static generator, robots generator and Vercel headers. This patch enables production indexing during Vercel production builds and keeps preview builds blocked. An explicit SEO_INDEXABLE=0/1 override exists for non-Vercel builds. The official host is the only host where the React head permits indexing.

Route and sitemap reconciliation: /about, /works and /portfolio redirect to the appropriate current pages; /media, /legacy, /sports/recruiting and /reading-list regain their existing page components; /work is included. /photos leads to the media page rather than XML. Existing podcast/speaking redirects are retained. No fabricated biography or new publication claims.

The build now checks canonical/sitemap agreement, route HTML, robots directives, JSON-LD syntax, and local social assets. Verify with a production-equivalent build and mobile browser before merging. Check actual response headers, robots and 404 status on the official host after deployment; submit both sitemaps and inspect representative URLs in Search Console.

Research: Google Search Essentials, JavaScript SEO basics, site migration guidance, canonicalization, ProfilePage schema, Google generative AI search guidance, and web.dev Core Web Vitals. Next: use actual Search Console data to identify nonbranded queries, fix low CTR titles, and build original author/book/podcast content around real query demand. Measure LCP, INP and CLS before changing animations. Never promise rankings or fabricate backlinks.
