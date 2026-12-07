// STAGING COPY — kiminou-knox-website rebuild canvas.
// Staging refresh: 2026-10-02 — redeploy current main snapshot.
//
// Rebuild order: hero → /books → /speaking → /press → /sports → /contact
// → court/craft toggle → business-site polish → red-button pixel world.
//
// The site ships with indexing disabled (noindex + X-Robots-Tag) until the
// rebuild is finished and promoted. Production stays untouched until then.

import { useEffect, useRef } from "react";
import { Switch, Route, Link, useLocation } from "wouter";
import ParticleHero from "./components/ParticleHero";
import HomeSections from "./components/HomeSections";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import ProfessionalAtmosphere from "./components/ProfessionalAtmosphere";
import Seo from "./components/Seo";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";
import Speaking from "./pages/Speaking";
import Press from "./pages/Press";
import Sports from "./pages/Sports";
import Contact from "./pages/Contact";
import Author from "./pages/Author";
import Work from "./pages/Work";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import BookUniverse from "./pages/BookUniverse";
import Now from "./pages/Now";
import LegacyTimeline from "./pages/LegacyTimeline";
import MediaGallery from "./pages/MediaGallery";
import Recruiting from "./pages/Recruiting";
import ReadingList from "./pages/ReadingList";

function ScrollToTop() {
  const [location] = useLocation();
  const initialLocation = useRef(location);
  useEffect(() => {
    if (location !== initialLocation.current) document.querySelectorAll("script[data-seo-static]").forEach((element) => element.remove());
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);
  return null;
}

function Home() {
  return (
    <>
      <Seo
        title="Kiminou Knox | Author, Poet, and Host of KimYaps"
        description="Official website of Kiminou Knox, Bay Area raised author and poet of ten published books, host of KimYaps, Director at AAFC, and creator of the Black Boy Lie universe."
        path="/"
        image="/photos/kiminou-knox/kiminou-knox-official-author-headshot-2026.jpg"
      />
      <main id="main-content">
        <ParticleHero />
        <HomeSections />
      </main>
    </>
  );
}

function NotFound() {
  return (
    <>
      <Seo
        title="Page not found — Kiminou Knox"
        description="That page isn't part of the story. Start back at the beginning with Kiminou Knox — author, athlete, speaker."
        path="/404"
      />
    <main id="main-content" className="bg-(--kk-paper) text-(--kk-ink) min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-6 pt-40 pb-24 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-(--kk-brass)">
          404
        </p>
        <h1 className="font-serif text-4xl md:text-5xl mt-5">Off the map.</h1>
        <p className="mt-4 text-lg text-(--kk-ink)/65">
          That page isn't part of the story. Start back at the beginning.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center rounded-full bg-(--kk-ink) px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-(--kk-paper) transition-colors hover:bg-(--kk-ink-soft) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--kk-ink)"
        >
          Back home
        </Link>
      </div>
    </main>
    </>
  );
}

export default function App() {
  return (
    <div className="professional-shell min-h-screen bg-(--kk-paper) text-(--kk-ink) antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:rounded-full focus:bg-(--kk-ink) focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-(--kk-paper)"
      >
        Skip to content
      </a>
      <ProfessionalAtmosphere />
      <ScrollToTop />
      <SiteHeader />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/books" component={Books} />
        <Route path="/books/universe" component={BookUniverse} />
        <Route path="/books/:id" component={BookDetail} />
        <Route path="/speaking" component={Speaking} />
        <Route path="/press" component={Press} />
        <Route path="/sports" component={Sports} />
        <Route path="/sports/recruiting" component={Recruiting} />
        <Route path="/legacy" component={LegacyTimeline} />
        <Route path="/media" component={MediaGallery} />
        <Route path="/reading-list" component={ReadingList} />
        <Route path="/contact" component={Contact} />
        <Route path="/author" component={Author} />
        <Route path="/work" component={Work} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogPost} />
        <Route path="/now" component={Now} />
        <Route component={NotFound} />
      </Switch>
      <SiteFooter />
    </div>
  );
}
