import { Link } from "wouter";
import { Headphones, ArrowUpRight } from "lucide-react";
import { PageHero, Section, CtaBand } from "@/components/Page";
import Seo from "@/components/Seo";

/**
 * /speaking — the business page. Real talks, real podcast, booking CTA.
 * No FX, no fake players: the audio below is the actual episode file.
 */

export const talks = [
  {
    num: "01",
    title: "Discipline and Faith in Daily Practice",
    body: "A practical talk on building habits that hold up under real pressure. It connects athletics, writing, structure, and spiritual grounding without turning discipline into performance.",
    tags: ["Schools", "Teams", "Faith"],
    tagline: "Show up. Do the work. Leave every space better than you found it.",
  },
  {
    num: "02",
    title: "Black Boy Voice and the Cost of Silence",
    body: "A conversation about identity, pressure, tenderness, and the language many young men are never given. The focus is honesty, not slogans.",
    tags: ["Youth", "Schools", "Community"],
    tagline: "The most dangerous thing you can do is stay silent when you have something real to say.",
  },
  {
    num: "03",
    title: "Building Creative Work That Lasts",
    body: "A grounded session for young creators on developing a practice, finishing projects, sharing work, and keeping integrity in a fast-moving digital world.",
    tags: ["Youth", "Community", "Schools"],
    tagline: "Prepare seriously. Stay close to the people you serve. Finish what you start.",
  },
];

const faqs = [
  {
    q: "What kinds of events does Kiminou speak at?",
    a: "School assemblies, team events, youth programs, community gatherings, and faith-centered conversations are all a fit when the room wants a direct and grounded message.",
  },
  {
    q: "What does a typical talk cover?",
    a: "Most talks connect discipline, identity, faith, writing, grief, and the work of finding a voice without performing one.",
  },
  {
    q: "How do you book Kiminou Knox?",
    a: "Use the booking form on the contact page. Include the audience, date window, and what you want the room to leave with.",
  },
  {
    q: "What is KimYaps?",
    a: "KimYaps is where I explore literature, psychology, philosophy and faith.",
  },
];

const podcastLinks = [
  { name: "Apple Podcasts", href: "https://podcasts.apple.com/us/podcast/kimyaps/id1850364308" },
  { name: "Spotify", href: "https://open.spotify.com/show/4TB8QKI52yaGIFDOCCkrYg" },
  { name: "Amazon Music", href: "https://music.amazon.com/podcasts/3db7d37c-3071-4eba-9fea-cadc50f5c543/kimyaps" },
  { name: "YouTube", href: "https://www.youtube.com/@KiminouKnoxOfficial" },
];

// Only owner-approved recordings; do not repopulate from the unrestricted RSS feed.
const episodes = [
  {
    "title": "God Knows Your Heart. Are You Sure That’s Good News?",
    "note": "Selected KimYaps episode",
    "src": "https://api.riverside.com/hosting-analytics/media/ed232aa0412d6103ff6b16deb4a8f6a3ec70c905d043ab9c1b545ac67c2bd546/eyJlcGlzb2RlSWQiOiIzMWExMmQ5MC05OGFmLTQ3MDUtYmJhZS1iNzc5ODliYzU3MjgiLCJwb2RjYXN0SWQiOiJmYjFkOWEzMS1jMTk4LTQxYmMtODlmMC01NTA1NTE5MDllMWQiLCJhY2NvdW50SWQiOiI2OTA3ZmYxNmU4YjYyODJiNDRkMDQ4ZjAiLCJwYXRoIjoibWVkaWEvY2xpcHMvNmE5OWU1ZDA2MDAxNzRkMDQ1MWY4MTk5L2tpbWlub3VzLXN0dWRpby1jb21wb3Nlci0yMDI2LTktM19fMjMtMjUtMzYubXAzIn0=.mp3",
    "guid": "31a12d90-98af-4705-bbae-b77989bc5728"
  },
  {
    "title": "The Abandoned Son and the Caged Daughter: How Childhood Wounds Shape Love",
    "note": "Selected KimYaps episode",
    "src": "https://api.riverside.com/hosting-analytics/media/66d84acf960d7f6bcb7057b5e83bc730efc04510dca51434de9072a554ad40a6/eyJlcGlzb2RlSWQiOiJkYzE2NjQ0MC1jNzgxLTQ2MjgtYTc3Ni1hM2UzNzNjODQ2NzQiLCJwb2RjYXN0SWQiOiJmYjFkOWEzMS1jMTk4LTQxYmMtODlmMC01NTA1NTE5MDllMWQiLCJhY2NvdW50SWQiOiI2OTA3ZmYxNmU4YjYyODJiNDRkMDQ4ZjAiLCJwYXRoIjoibWVkaWEvY2xpcHMvNmEzY2QwNmYxOGI2Mzk4ZWZlZjRmNDM5L2tpbWlub3VzLXN0dWRpby1jb21wb3Nlci0yMDI2LTYtMjVfXzgtNTMtMzUubXAzIn0=.mp3",
    "guid": "dc166440-c781-4628-a776-a3e373c84674"
  },
  {
    "title": "Psychology Of The Abandoned Son",
    "note": "Selected KimYaps episode",
    "src": "https://api.riverside.com/hosting-analytics/media/fdc001340d69235ae6b345999153b7545358c3da7f3a5f655ccd4c8ef0b88e6f/eyJlcGlzb2RlSWQiOiJiMWM5NzE0ZS05N2ZlLTRiZjgtOTZkYS0yNzM1OGJjOGRkNTciLCJwb2RjYXN0SWQiOiJmYjFkOWEzMS1jMTk4LTQxYmMtODlmMC01NTA1NTE5MDllMWQiLCJhY2NvdW50SWQiOiI2OTA3ZmYxNmU4YjYyODJiNDRkMDQ4ZjAiLCJwYXRoIjoibWVkaWEvY2xpcHMvNmEzYjI3YTBlYTRhZWZmNGU2NWVkZjgxL2tpbWlub3VzLXN0dWRpby1jb21wb3Nlci0yMDI2LTYtMjRfXzItNDEtMy5tcDMifQ==.mp3",
    "guid": "b1c9714e-97fe-4bf8-96da-27358bc8dd57"
  },
  {
    "title": "Black Mothers, Black Daughters, and What We Inherit",
    "note": "Selected KimYaps episode",
    "src": "https://api.riverside.com/hosting-analytics/media/28006f4b511c26bfe5ee180c179ae40c9b5f3c52768b9532ae230e9096781c8a/eyJlcGlzb2RlSWQiOiJhMTI2MTlkNS03NzY1LTQzYzgtYTA3MC0yMjMyMzE5YTIzODAiLCJwb2RjYXN0SWQiOiJmYjFkOWEzMS1jMTk4LTQxYmMtODlmMC01NTA1NTE5MDllMWQiLCJhY2NvdW50SWQiOiI2OTA3ZmYxNmU4YjYyODJiNDRkMDQ4ZjAiLCJwYXRoIjoibWVkaWEvY2xpcHMvNmEzYjFmMjYxMmYwNDQ4OWI4OGUwNDg5L2tpbWlub3VzLXN0dWRpby1jb21wb3Nlci0yMDI2LTYtMjRfXzItNC01NC5tcDMifQ==.mp3",
    "guid": "a12619d5-7765-43c8-a070-2232319a2380"
  },
  {
    "title": "When Pain Becomes Your Personality | Inner Voice Healing | KimYaps",
    "note": "Selected KimYaps episode",
    "src": "https://api.riverside.com/hosting-analytics/media/981da2339c4ad8e625515af307b714ae0e540e673f44ad056e6ffa8cff57f767/eyJlcGlzb2RlSWQiOiJkZDIzYmY0ZS04ZGY1LTQ4YTQtYmZlNC1mN2UyM2ZkMjQyYWUiLCJwb2RjYXN0SWQiOiJmYjFkOWEzMS1jMTk4LTQxYmMtODlmMC01NTA1NTE5MDllMWQiLCJhY2NvdW50SWQiOiI2OTA3ZmYxNmU4YjYyODJiNDRkMDQ4ZjAiLCJwYXRoIjoibWVkaWEvY2xpcHMvNjliMGU1YWFmMDk3NTAzOGE5NjczODM0L2tpbWlub3VzLXN0dWRpby1jb21wb3Nlci0yMDI2LTMtMTFfXzQtNDYtNTAubXAzIn0=.mp3",
    "guid": "dd23bf4e-8df5-48a4-bfe4-f7e23fd242ae"
  },
  {
    "title": "Manipulation in Relationships Part 1 | KimYaps",
    "note": "Selected KimYaps episode",
    "src": "https://api.riverside.com/hosting-analytics/media/326e56191f0de59054df371e0b919aaf5b069ad984754440373bb80661c23fa2/eyJlcGlzb2RlSWQiOiI2NWMwNmExNy03MGFjLTQ1OTUtYjFlNi1kMGRhY2RiYjc4ZTciLCJwb2RjYXN0SWQiOiJmYjFkOWEzMS1jMTk4LTQxYmMtODlmMC01NTA1NTE5MDllMWQiLCJhY2NvdW50SWQiOiI2OTA3ZmYxNmU4YjYyODJiNDRkMDQ4ZjAiLCJwYXRoIjoibWVkaWEvY2xpcHMvNjlhMzUxMjIwZjM3YjYwYjYxMWI0YzE4L2tpbWlub3VzLXN0dWRpby1jb21wb3Nlci0yMDI2LTItMjhfXzIxLTMzLTM4Lm1wMyJ9.mp3",
    "guid": "65c06a17-70ac-4595-b1e6-d0dacdbb78e7"
  },
  {
    "title": "Protecting Your Peace or Avoiding Love? | KimYaps",
    "note": "Selected KimYaps episode",
    "src": "https://api.riverside.com/hosting-analytics/media/d19ebfb2f1a5c0e744188ecd73f31f66291fc0198cd706f56ecd50ac32d8edbe/eyJlcGlzb2RlSWQiOiIzMDkzYWFkNy0wODU2LTQ4NjktODg2Zi0wMDY5NmQ3MWFmZWEiLCJwb2RjYXN0SWQiOiJmYjFkOWEzMS1jMTk4LTQxYmMtODlmMC01NTA1NTE5MDllMWQiLCJhY2NvdW50SWQiOiI2OTA3ZmYxNmU4YjYyODJiNDRkMDQ4ZjAiLCJwYXRoIjoibWVkaWEvY2xpcHMvNjk5ZDUyNjU5YzNiN2YyOWE2OTBlYTdlL2tpbWlub3VzLXN0dWRpby1jb21wb3Nlci0yMDI2LTItMjRfXzgtMjUtMjUubXAzIn0=.mp3",
    "guid": "3093aad7-0856-4869-886f-00696d71afea"
  },
  {
    "title": "The Power of the Tongue Part 2: Self-Talk and Faith | KimYaps",
    "note": "Selected KimYaps episode",
    "src": "https://api.riverside.com/hosting-analytics/media/e4a439b8e2ef53b5ab56fceac696469af9bba05b70a8ec0b966a033566f73029/eyJlcGlzb2RlSWQiOiIxZTU1YTU3Yi04MjEzLTQ0MTgtODg3Zi0xM2YyM2ExZmFiYTYiLCJwb2RjYXN0SWQiOiJmYjFkOWEzMS1jMTk4LTQxYmMtODlmMC01NTA1NTE5MDllMWQiLCJhY2NvdW50SWQiOiI2OTA3ZmYxNmU4YjYyODJiNDRkMDQ4ZjAiLCJwYXRoIjoibWVkaWEvY2xpcHMvNjk3YjA3OTg2ZTZhNzQ4ZjBiMmI2MWFmL2tpbWlub3VzLXN0dWRpby1jb21wb3Nlci0yMDI2LTEtMjlfXzgtOS0xMS5tcDMifQ==.mp3",
    "guid": "1e55a57b-8213-4418-887f-13f23a1faba6"
  },
  {
    "title": "The Power of the Tongue Part 1: Words Shape Your Life | KimYaps",
    "note": "Selected KimYaps episode",
    "src": "https://api.riverside.com/hosting-analytics/media/bfbbf843f0e3ee6844fd54b145f48dbee9adeeca230908d7712284fc058251d4/eyJlcGlzb2RlSWQiOiJkZWY1ZTZlMi05MWUyLTQ3YzAtODE0Yy02NDJmYjkyODQ1NDIiLCJwb2RjYXN0SWQiOiJmYjFkOWEzMS1jMTk4LTQxYmMtODlmMC01NTA1NTE5MDllMWQiLCJhY2NvdW50SWQiOiI2OTA3ZmYxNmU4YjYyODJiNDRkMDQ4ZjAiLCJwYXRoIjoibWVkaWEvY2xpcHMvNjk3OWI0OTAwYTdlZjQ3ODMzYTE1MjBmL2tpbWlub3VzLXN0dWRpby1jb21wb3Nlci0yMDI2LTEtMjhfXzgtMi00MC5tcDMifQ==.mp3",
    "guid": "def5e6e2-91e2-47c0-814c-642fb9284542"
  },
  {
    "title": "Lone Wolf Bible Study: Why Community Matters | KimYaps",
    "note": "Selected KimYaps episode",
    "src": "https://api.riverside.com/hosting-analytics/media/966495651fe2aea28c2f507df9840e22d7eeb7958d701aeb1889523c1177c56e/eyJlcGlzb2RlSWQiOiI1NDJkNzdhZi0zYTc4LTRmYTItYTc2Ni03YTE2Y2M4NDFmNjYiLCJwb2RjYXN0SWQiOiJmYjFkOWEzMS1jMTk4LTQxYmMtODlmMC01NTA1NTE5MDllMWQiLCJhY2NvdW50SWQiOiI2OTA3ZmYxNmU4YjYyODJiNDRkMDQ4ZjAiLCJwYXRoIjoibWVkaWEvY2xpcHMvNjkyY2YyMTk2ZjIzMGIzZWQ5Nzk4ODRjL2tpbWlub3VzLXN0dWRpby1jb21wb3Nlci0yMDI1LTEyLTFfXzItNDAtNDEubXAzIn0=.mp3",
    "guid": "542d77af-3a78-4fa2-a766-7a16cc841f66"
  }
];

export default function Speaking() {
  return (
    <>
      <Seo
        title="Speaking & KimYaps Podcast - Kiminou Knox"
        description="KimYaps is where I explore literature, psychology, philosophy and faith."
        path="/speaking"
        image="/photos/kiminou-knox/kiminou-knox-official-author-headshot-2026.jpg"
      />
      <main id="main-content" className="bg-(--kk-paper) text-(--kk-ink)">
      <PageHero
        eyebrow="Speaking & Voice"
        title={
          <>
            Speaking and <em className="italic">KimYaps.</em>
          </>
        }
        lede="Speaking inquiries are welcome from schools, teams, youth programs and faith communities."
        stats={[
          { label: "Signature talks", value: "3" },
          { label: "Podcast", value: "KimYaps" },
          { label: "Home base", value: "New Orleans" },
        ]}
      />

      {/* ——— Talks ——— */}
      <Section eyebrow="Signature Talks" title="What he brings to the room">
        <ol className="divide-y divide-(--kk-ink)/12 border-y border-(--kk-ink)/12">
          {talks.map((t) => (
            <li key={t.num} className="py-10 md:py-12 grid gap-6 md:grid-cols-[80px_1fr] md:gap-10">
              <span className="font-serif text-4xl md:text-5xl text-(--kk-brass)">{t.num}</span>
              <div>
                <h3 className="font-serif text-2xl md:text-3xl leading-tight">{t.title}</h3>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-(--kk-ink)/70">{t.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {t.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-semibold uppercase tracking-[0.18em] border border-(--kk-ink)/20 rounded-full px-3 py-1.5 text-(--kk-ink)/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-6 border-l-2 border-(--kk-brass) pl-5 text-lg text-(--kk-ink)/75 max-w-xl">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-(--kk-ink)/50 not-italic mb-1.5">
                    The takeaway
                  </span>
                  <span className="font-serif italic text-xl text-(--kk-ink)/85">{t.tagline}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* ——— Podcast ——— */}
      <Section dark eyebrow="KimYaps" title="The podcast">
        <p className="max-w-2xl text-lg leading-relaxed text-(--kk-paper)/70">
          KimYaps is where I explore literature, psychology, philosophy and faith.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {podcastLinks.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-(--kk-paper)/25 px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-(--kk-paper)/85 transition-colors hover:border-(--kk-gold) hover:text-(--kk-gold)"
            >
              <Headphones className="w-4 h-4" aria-hidden />
              {p.name}
              <ArrowUpRight className="w-4 h-4" aria-hidden />
            </a>
          ))}
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {episodes.map((ep) => (
            <figure
              key={ep.src}
              className="rounded-sm border border-(--kk-paper)/15 bg-(--kk-paper)/5 p-6"
            >
              <figcaption>
                <p className="font-serif text-xl">{ep.title}</p>
                <p className="mt-1 text-sm uppercase tracking-[0.18em] text-(--kk-paper)/50">
                  {ep.note}
                </p>
              </figcaption>
              <audio controls preload="none" src={ep.src} className="mt-5 w-full">
                Your browser does not support the audio element.
              </audio>
            </figure>
          ))}
        </div>
      </Section>

      {/* ——— FAQ ——— */}
      <Section eyebrow="Booking Notes" title="Before you reach out">
        <dl className="grid gap-x-12 gap-y-10 md:grid-cols-2 max-w-5xl">
          {faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-serif text-xl md:text-2xl">{f.q}</dt>
              <dd className="mt-3 text-(--kk-ink)/70 leading-relaxed">{f.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CtaBand
        title="Bring Kiminou to your room."
        text="Schools, teams, youth programs, and faith communities — tell us the audience, the date window, and what the room should leave with."
        href="/contact"
        label="Start a booking inquiry"
      />
    </main>
    </>
  );
}
