import type { Metadata } from "next";
import { Caveat, Fraunces, Karla, Marcellus_SC, Pacifico } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { FeedbackForm } from "./FeedbackForm";
import { HoopLogo, MonogramLogo, StampLogo } from "./Logos";
import "./saylormade.css";

// SaylorMade brand + website proposal for a client. everything lives in this folder,
// plus the images in public/saylormade and the header + CSP line in vercel.json.
// bump VERSION when a new round goes out so we both know which one she's reacting to.
const VERSION = "v1";
const DATE = "November 29, 2026";

const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-sm-fraunces" });
const marcellus = Marcellus_SC({ subsets: ["latin"], weight: "400", variable: "--font-sm-marcellus" });
const karla = Karla({ subsets: ["latin"], variable: "--font-sm-karla" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-sm-caveat" });
const pacifico = Pacifico({ subsets: ["latin"], weight: "400", variable: "--font-sm-pacifico" });

export const metadata: Metadata = {
  title: "SaylorMade Brand & Website Proposal | Kt Saylor",
  description: "Brand direction and website plan for SaylorMade, an Ozarks embroidery shop.",
  robots: "noindex, nofollow, noarchive",
  alternates: { canonical: "/saylormade_proposal" },
};

const COLORS = [
  { name: "Natural Blush", hex: "#E8B9A6" },
  { name: "Sunset Ember", hex: "#D98B5F" },
  { name: "Red Clay", hex: "#B8674A" },
  { name: "Ozark Pine", hex: "#3F5B4A" },
  { name: "River Slate", hex: "#5E7B83" },
  { name: "Bluff Stone", hex: "#A39A8C" },
  { name: "Linen", hex: "#F4EDE3" },
  { name: "Thread Ink", hex: "#2E2A26" },
];

const TEXTURES = [
  { src: "/saylormade/running-stitch.svg", name: "Running stitch" },
  { src: "/saylormade/bluff-contours.svg", name: "Bluff contours" },
  { src: "/saylormade/sashiko-waves.svg", name: "Sashiko waves (seigaiha)" },
  { src: "/saylormade/sashiko-circles.svg", name: "Sashiko circles (shippo)" },
];

const SITEMAP: { group: string; pages: [string, string, string][] }[] = [
  {
    group: "Main menu",
    pages: [
      ["Home", "/", "Splits right away into Workwear and Homespun, with Get a Quote up top"],
      ["How It Works", "/how-it-works", "Quote, proof, digitizing, stitching, pickup"],
      ["Get a Quote", "/quote", "A real form with a logo upload"],
      ["Our Work", "/gallery", "Photos of finished pieces"],
      ["About", "/about", "Your story and the shop"],
      ["FAQ", "/faq", "Quick answers people (and AI search) look for"],
      ["Contact", "/contact", "Phone, email, hours, service area"],
      ["Gift Cards", "/gift-cards", "Carried over from the old site"],
    ],
  },
  {
    group: "Workwear",
    pages: [
      ["Custom Hats", "/workwear/custom-hats", ""],
      ["Custom Patches", "/workwear/custom-patches", ""],
      ["Shirts & Jackets", "/workwear/company-apparel", ""],
      ["Uniforms", "/workwear/uniforms", "Replaces the old Police Uniforms page"],
      ["Brands We Carry", "/workwear/brands", "All five brands on one page"],
      ["Company Store", "external link", "The existing companycasuals.com store"],
    ],
  },
  {
    group: "Homespun",
    pages: [
      ["Flour Sack Towels", "/homespun/flour-sack-towels", ""],
      ["Aprons", "/homespun/aprons", ""],
      ["Patches", "/homespun/patches", "Same product, written for gift shoppers"],
    ],
  },
  { group: "Footer only", pages: [["Shipping & Returns", "/shipping-returns", ""], ["Privacy", "/privacy", ""]] },
];

const SWITCH = [
  "Buy the new domain (around $10 to $15 a year).",
  "Build the new site on a free Wix site, hidden from Google until it's ready.",
  "Back up anything worth keeping from the old site: client contacts, form submissions, and photos of past work.",
  "Move your Premium plan to the new site and connect the new domain.",
  "Connect the old domain as a redirect, so old links, inherited clients, and Google rankings land on the new site. Keep renewing the old domain for at least a year.",
  "Add page-by-page redirects for the old pages (Brands, Police Uniforms, Services, Gift Card) so nothing lands on an error page.",
  "Update your business name and website on Google Business Profile, Search Console, and any directory listings (I can help).",
];

const NEXT = [
  ["You review the board", "and fill out the feedback form at the bottom."],
  ["Logo round two:", "I refine your pick and redraw any stock art as original art."],
  ["Final brand files:", "logos for print, web, and your embroidery digitizer, plus the color and font guide."],
  ["Website wireframes:", "the homepage and one product page, laid out with the new brand."],
  ["Build and launch:", "new site goes live, Premium plan moves over, old domain redirects."],
];

function Section({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="sm-stitch flex flex-col gap-6 py-12">
      <div className="flex flex-col gap-1">
        <p className="sm-badge text-[13px] text-[var(--sm-pine)]">{kicker}</p>
        <h2 id={`${id}-h`} className="sm-display text-[34px] leading-tight sm:text-[40px]">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

export default function SaylorMadeProposal() {
  return (
    <div
      className={`sm-page min-h-screen ${fraunces.variable} ${marcellus.variable} ${karla.variable} ${caveat.variable} ${pacifico.variable}`}
      data-no-stamps
    >
      <div className="sm-stripes" aria-hidden />
      <main className="mx-auto max-w-[1040px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16">
        {/* header */}
        <header className="flex flex-col gap-3 pb-12">
          <p className="sm-badge text-[13px] text-[var(--sm-pine)]">
            Brand &amp; Website Proposal · {VERSION} · {DATE}
          </p>
          <h1 className="sm-display text-[56px] leading-none sm:text-[88px]">
            Saylor<span className="italic font-medium text-[var(--sm-clay-text)]">Made</span>
          </h1>
          <div className="w-full max-w-[440px] border-t-[3px] border-dashed border-[var(--sm-clay-text)]" aria-hidden />
          <p className="sm-note text-[30px] text-[var(--sm-clay-text)]">stitched in the Ozarks</p>
        </header>

        <Section id="hi" kicker="Start here" title="Hi! Here's the plan for SaylorMade">
          <div className="flex max-w-[680px] flex-col gap-4 text-lg leading-relaxed">
            <p>
              This proposal covers two things: a new brand for SaylorMade and the layout for a new website. Nothing here
              is final. It&apos;s a direction for you to react to.
            </p>
            <p>
              Scroll through, then tell me what you think in the{" "}
              <a href="#feedback" className="font-bold text-[var(--sm-pine)] underline">
                feedback form
              </a>{" "}
              at the bottom.
            </p>
          </div>
        </Section>

        <Section id="direction" kicker="The direction" title="Ozark sunsets, linen and thread">
          <p className="max-w-[680px] text-lg leading-relaxed">
            <strong>Vibe:</strong> Ozark sunsets, linen and thread, handmade, stamped badges, natural movement. Warm and a
            little vintage, so it feels local and personal instead of corporate. One brand, two product lines:
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-[20px] bg-[var(--sm-pine)] p-7 text-[var(--sm-linen)]">
              <h3 className="sm-display text-[32px]">SaylorMade Workwear</h3>
              <p className="sm-note text-[26px] text-[var(--sm-blush)]">&ldquo;Your logo, stitched right and on time.&rdquo;</p>
              <p className="text-base leading-relaxed">
                Corporate hats and custom patches, plus company shirts, for local businesses, crews, schools, churches,
                and teams. Straight talk: clear quotes, real turnaround times, proof before stitching.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-[20px] bg-[var(--sm-blush)] p-7">
              <h3 className="sm-display text-[32px]">SaylorMade Homespun</h3>
              <p className="sm-note text-[26px] text-[#6e3826]">&ldquo;Made slow, stitched in the Ozarks.&rdquo;</p>
              <p className="text-base leading-relaxed">
                Flour sack towels and aprons, with patches crossing over as gifts. For gift shoppers, locals, and
                visitors who want a piece of the Ozarks. Warmer storytelling.
              </p>
            </div>
          </div>
        </Section>

        <Section id="logos" kicker="The brand" title="Logos">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { name: "A · Cottage Hoop", use: "Main logo. Best for the website header, storefront and booth signage, social media banners, and Homespun packaging like hang tags and towel bands.", Art: HoopLogo },
              { name: "B · Firefly Stamp", use: "Workwear logo. Best for hat patches, left-chest and sleeve hits, stickers, and a rubber stamp for kraft bags and boxes.", Art: StampLogo },
              { name: "C · SM Monogram", use: "Small-space mark. Best for the social profile picture, website icon, and sew-in product labels.", Art: MonogramLogo },
            ].map(({ name, use, Art }) => (
              <div key={name} className="flex flex-col items-center gap-3 text-center">
                <Art p={`board-${name[0]}`} />
                <h3 className="text-lg font-bold">{name}</h3>
                <p className="text-[15px] leading-relaxed text-[var(--sm-muted)]">{use}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="colors" kicker="The brand" title="Colors">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {COLORS.map((c) => (
              <div key={c.hex} className="flex flex-col gap-1.5">
                <div className="h-24 rounded-xl border border-[var(--sm-line)]" style={{ background: c.hex }} />
                <p className="text-[15px] font-bold">{c.name}</p>
                <p className="text-sm text-[var(--sm-muted)]">{c.hex}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="type" kicker="The brand" title="Fonts">
          <div className="flex flex-col rounded-2xl bg-[var(--sm-paper)] px-6 py-2">
            {[
              { role: "Headlines", name: <span className="sm-display text-2xl">Fraunces</span>, sample: <span className="sm-display text-[34px] leading-tight sm:text-[42px]">Stitched in the Ozarks</span> },
              { role: "Badge caps", name: <span className="text-xl" style={{ fontFamily: "var(--font-sm-marcellus), serif" }}>Marcellus SC</span>, sample: <span className="sm-badge text-lg sm:text-[22px]">SaylorMade · Ozark Embroidery</span> },
              { role: "Body", name: <span className="text-[22px] font-medium">Karla</span>, sample: <span className="text-lg leading-relaxed">Custom hats, patches, flour sack towels, and aprons, made to order by a small shop in the Ozarks.</span> },
              { role: "Accent", name: <span className="sm-note text-3xl text-[var(--sm-clay-text)]">Caveat</span>, sample: <span className="sm-note text-[34px] text-[var(--sm-clay-text)]">made with love, one stitch at a time</span> },
            ].map((f, i) => (
              <div key={f.role} className={`grid items-center gap-2 py-4 sm:grid-cols-[170px_1fr] sm:gap-6 ${i < 3 ? "border-b-2 border-dashed border-[var(--sm-clay)]" : ""}`}>
                <div className="flex flex-col gap-1">
                  <p className="sm-badge text-xs text-[var(--sm-pine)]">{f.role}</p>
                  {f.name}
                </div>
                {f.sample}
              </div>
            ))}
          </div>
          <p className="text-sm text-[var(--sm-muted)]">All four are free Google Fonts, licensed for commercial use.</p>
        </Section>

        <Section id="textures" kicker="The brand" title="Textures & the Ozark toile">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {TEXTURES.map((t) => (
              <figure key={t.src} className="flex flex-col gap-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.src} alt="" className="aspect-[32/15] w-full rounded-xl object-cover" />
                <figcaption className="text-[15px] font-bold">{t.name}</figcaption>
              </figure>
            ))}
          </div>
          <figure className="flex flex-col gap-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/saylormade/enamel.webp" alt="" className="h-20 w-full rounded-xl object-cover" />
            <figcaption className="text-[15px] font-bold">Enamelware speckle</figcaption>
          </figure>
          <figure className="flex flex-col gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/saylormade/ozark-toile.webp"
              alt="Ozark toile pattern: barns, thistles, acorns, and fireflies in blue on linen with orange speckles"
              className="w-full rounded-2xl"
            />
            <figcaption className="text-[15px] leading-relaxed text-[var(--sm-muted)]">
              <strong className="text-[var(--sm-ink)]">Ozark toile.</strong> For packaging, tissue paper, tote linings,
              or the website background.
            </figcaption>
          </figure>
        </Section>

        <Section id="website" kicker="The website" title="Every page on the new site">
          <div className="grid gap-6 md:grid-cols-2">
            {SITEMAP.map((g) => (
              <div key={g.group} className="flex flex-col gap-3 rounded-2xl bg-[var(--sm-paper)] p-6">
                <h3 className="sm-badge text-sm text-[var(--sm-clay-text)]">{g.group}</h3>
                <ul className="flex flex-col gap-3">
                  {g.pages.map(([name, url, note]) => (
                    <li key={name} className="flex flex-col">
                      <span className="sm-display text-lg">{name}</span>
                      <span className="text-sm text-[var(--sm-muted)]">
                        {url}
                        {note && <> · {note}</>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="switch" kicker="The website" title="The website switch">
          <p className="max-w-[680px] text-lg leading-relaxed">
            You already paid for Wix Premium through next year, so we keep it and move it to the new site instead of
            buying anything twice.
          </p>
          <ol className="flex max-w-[760px] list-decimal flex-col gap-2.5 pl-6 text-base leading-relaxed marker:font-bold marker:text-[var(--sm-clay-text)]">
            {SWITCH.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </Section>

        <aside className="mb-12 rounded-2xl border-2 border-dashed border-[var(--sm-clay)] bg-[var(--sm-paper)] p-6 text-base leading-relaxed">
          <p className="sm-badge mb-2 text-xs text-[var(--sm-clay-text)]">A note on the artwork</p>
          <p>
            The fireflies, acorns, and thistles here are Adobe Stock art, used to show the direction. Adobe Stock&apos;s
            license doesn&apos;t allow stock art inside a logo or trademark, so once you pick a logo, its artwork gets
            redrawn as original art. The cottage and barn drawings are already original, but they&apos;re still rough
            sketches. Stock art can work in packaging and patterns, but printing it on products you sell can need an
            extended license, so we&apos;ll check each file before it goes on towels or aprons.
          </p>
        </aside>

        <Section id="next" kicker="What happens next" title="Next steps">
          <ol className="flex max-w-[760px] flex-col gap-3 text-base leading-relaxed">
            {NEXT.map(([b, rest], i) => (
              <li key={b} className="flex gap-3">
                <span className="sm-display flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[var(--sm-clay)] text-[var(--sm-paper)]">
                  {i + 1}
                </span>
                <span className="pt-1">
                  <strong>{b}</strong> {rest}
                </span>
              </li>
            ))}
          </ol>
        </Section>

        <section id="feedback" aria-labelledby="feedback-h" className="sm-stitch flex flex-col gap-2 pt-12">
          <p className="sm-badge text-[13px] text-[var(--sm-pine)]">Your turn</p>
          <h2 id="feedback-h" className="sm-display text-[40px] leading-tight sm:text-[52px]">
            Your feedback
          </h2>
          <p className="max-w-[640px] text-lg leading-relaxed text-[var(--sm-muted)]">
            Pick, check, and type. Nothing is locked in, and it all comes straight to me. Skip anything you&apos;re not
            sure about yet.
          </p>
          <FeedbackForm />
        </section>
      </main>
      <footer className="flex flex-col items-center gap-2 px-5 pb-6 text-sm text-[var(--sm-muted)]">
        <p>
          Prepared by{" "}
          <Link href="/" className="font-bold text-[var(--sm-pine)] underline">
            Kt Saylor
          </Link>
        </p>
      </footer>
      <div className="sm-stripes flip" aria-hidden />
    </div>
  );
}
