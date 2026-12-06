import { Helmet } from "react-helmet-async";
import { lazy, Suspense } from "react";
const PageHero3D = lazy(() => import("@/components/LuxuryFX/PageHero3D"));
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ConstellationTimeline from "@/components/ConstellationTimeline";
import SplitNarrative from "@/components/SplitNarrative";
import { BioIntroduction, BioBody } from "@/components/OfficialBiography";
import { KIMINOU_IMAGES } from "@/lib/kiminouMedia";
import { breadcrumbSchema, personSchema, SITE_URL } from "@/lib/seo";

const Radiograph = lazy(() => import("@/components/LuxuryFX/Radiograph"));
const TypewriterArchaeology = lazy(() => import("@/components/LuxuryFX/TypewriterArchaeology"));

export default function About() {
  const officialHeadshotUrl = `${SITE_URL}${KIMINOU_IMAGES.officialHeadshot.src}`;
  const outdoorPortraitUrl = `${SITE_URL}${KIMINOU_IMAGES.outdoorPortrait.src}`;

  // Shared Person schema from seo.ts — keeps About and the rest of the site in sync
  const baseSchema = personSchema();

  // Extend the shared schema with the About-page WebPage node
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      ...baseSchema["@graph"],
      {
        "@type": "WebPage",
        "@id": "https://www.kiminouknox.com/about#webpage",
        "url": "https://www.kiminouknox.com/about",
        "name": "About Kiminou Knox — Author, Athlete, Speaker",
        "description": "Learn about Kiminou Knox — Bay Area raised, New Orleans based author and poet of ten books, host of KimYaps, Director at AAFC, and youth speaker.",
        "isPartOf": { "@id": "https://www.kiminouknox.com/#website" },
        "about": { "@id": "https://www.kiminouknox.com/#person" },
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": outdoorPortraitUrl,
          "name": KIMINOU_IMAGES.outdoorPortrait.title,
          "caption": KIMINOU_IMAGES.outdoorPortrait.caption,
          "width": KIMINOU_IMAGES.outdoorPortrait.width,
          "height": KIMINOU_IMAGES.outdoorPortrait.height
        }
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>About Kiminou Knox — Author and Poet | Bay Area Raised, New Orleans Based</title>
        <meta name="description" content="Kiminou Knox is a Bay Area raised, New Orleans based author and poet with ten published books. Host of KimYaps. Director at AAFC. Creator of the Black Boy Lie universe." />
        <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" />
        <link rel="canonical" href="https://www.kiminouknox.com/about" />
        
        <meta property="og:type" content="profile" />
        <meta property="og:profile:first_name" content="Kiminou" />
        <meta property="og:profile:last_name" content="Knox" />
        <meta property="og:title" content="About Kiminou Knox — Author and Poet" />
        <meta property="og:description" content="Bay Area raised, New Orleans based author and poet with ten published books. Host of KimYaps. Director at AAFC." />
        <meta property="og:url" content="https://www.kiminouknox.com/about" />
        <meta property="og:image" content={outdoorPortraitUrl} />
        <meta property="og:site_name" content="Kiminou Knox" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@KnoxKiminou" />
        <meta name="twitter:title" content="About Kiminou Knox — Author and Poet" />
        <meta name="twitter:description" content="Bay Area raised, New Orleans based author and poet with ten published books. Host of KimYaps. Director at AAFC." />
        <meta name="twitter:image" content={outdoorPortraitUrl} />
        
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: SITE_URL },
              { name: "About", url: `${SITE_URL}/about` },
            ]),
          )}
        </script>
      </Helmet>

      <Header />

      <main id="main-content" className="min-h-screen bg-background pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="relative mb-12 flex min-h-[300px] items-end overflow-hidden">
            {/* Contained foreground 3D band behind the title (glass frame). */}
            <Suspense fallback={null}>
              <PageHero3D variant="about" />
            </Suspense>
            <h1 className="relative z-10 text-5xl lg:text-6xl font-serif font-bold mb-6 text-foreground" data-testid="about-heading">
              About Kiminou Knox
            </h1>
          </div>

          <div className="mb-12 grid gap-6 overflow-hidden border border-border bg-card md:grid-cols-[0.95fr_1.05fr]">
            <div className="relative min-h-[420px] bg-muted">
              <img
                src={KIMINOU_IMAGES.outdoorPortrait.src}
                alt={KIMINOU_IMAGES.outdoorPortrait.alt}
                width={KIMINOU_IMAGES.outdoorPortrait.width}
                height={KIMINOU_IMAGES.outdoorPortrait.height}
                loading="eager"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-8">
              <div className="text-lg leading-relaxed text-foreground">
                <BioIntroduction />
              </div>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="text-foreground leading-relaxed text-lg">
              <BioBody />
            </div>
          </div>
        </div>
      </main>

      <Suspense fallback={null}>
        <Radiograph />
      </Suspense>

      <SplitNarrative />
      <ConstellationTimeline />

      <Suspense fallback={null}>
        <TypewriterArchaeology />
      </Suspense>

      <Footer />
    </>
  );
}
