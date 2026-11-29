"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { HoopLogo, MonogramLogo, StampLogo } from "./Logos";
import { ArchWindow, CapsuleBadge, SunSeal, SunburstStamp } from "./MountainLogos";
import { SitemapDiagram } from "./SitemapDiagram";

// the whole page is the form: she reacts right under each part, then hits send at the bottom.
// it posts to Formspree (the site is static, so there's no server of its own).
// paste the form id from formspree.io here, e.g. "xabcdwxy". until then the button says it isn't connected.
const FORMSPREE_ID = "";
// a shared Google Drive folder for photos of her work. leave "" to hide the link.
const PHOTOS_URL = "";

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

const LOGOS = [
  {
    name: "Cottage Hoop",
    letter: "A",
    use: "Main logo. Best for the website header, storefront and booth signage, social media banners, and Homespun packaging like hang tags and towel bands.",
    Art: HoopLogo,
  },
  {
    name: "Firefly Stamp",
    letter: "B",
    use: "Workwear logo. Best for hat patches, left-chest and sleeve hits, stickers, and a rubber stamp for kraft bags and boxes.",
    Art: StampLogo,
  },
  {
    name: "SM Monogram",
    letter: "C",
    use: "Small-space mark. Best for the social profile picture, website icon, and sew-in product labels.",
    Art: MonogramLogo,
  },
];

const PAIRS = [
  {
    name: "Mountain Capsules",
    letter: "D",
    use: "Line-art mountains and a winding river inside a tall capsule. D1 has sun rays and the name arched around it, D2 has wave scales and the name stacked down the side. Best for hat patches, hang tags, and the website header.",
    arts: [
      { label: "D1", Art: CapsuleBadge },
      { label: "D2", Art: ArchWindow },
    ],
  },
  {
    name: "Mountain Stamps",
    letter: "E",
    use: "Round stamps with two peaks and a river coming out of the valley. E1 is a one-color sunburst stamp, E2 is a solid clay seal with wave scales in the river. Best for a rubber stamp on kraft bags, stickers, and booth signs.",
    arts: [
      { label: "E1", Art: SunburstStamp },
      { label: "E2", Art: SunSeal },
    ],
  },
];

const TEXTURES = [
  { src: "/saylormade/running-stitch.svg", name: "Running stitch" },
  { src: "/saylormade/bluff-contours.svg", name: "Bluff contours" },
  { src: "/saylormade/sashiko-waves.svg", name: "Sashiko waves (seigaiha)" },
  { src: "/saylormade/sashiko-circles.svg", name: "Sashiko circles (shippo)" },
];

const PRODUCTS = ["Corporate hats", "Custom patches", "Flour sack towels", "Aprons"];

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
  ["You react to this page", "and hit send at the bottom."],
  ["Logo round two:", "I refine your pick and redraw the artwork as original art."],
  ["Final brand files:", "logos for print, web, and your embroidery digitizer, plus the color and font guide."],
  ["Website wireframes:", "the homepage and one product page, laid out with the new brand."],
  ["Build and launch:", "new site goes live, Premium plan moves over, old domain redirects."],
];

const field =
  "w-full rounded-[10px] border border-[var(--sm-line)] bg-[var(--sm-paper)] px-3.5 py-3 text-base font-normal text-[var(--sm-ink)] placeholder:text-[#8c8378]";

function Section({ id, kicker, title, children }: { id: string; kicker?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="sm-stitch flex flex-col gap-6 py-12">
      <div className="flex flex-col gap-1">
        {kicker && <p className="sm-badge text-[13px] text-[var(--sm-pine)]">{kicker}</p>}
        <h2 id={`${id}-h`} className="sm-display text-[34px] leading-tight sm:text-[40px]">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

// the feedback box that sits under each part of the proposal
function YourTake({ children }: { children: ReactNode }) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-4 rounded-2xl border-2 border-dashed border-[var(--sm-clay)] bg-[#fffdf9cc] p-5 sm:p-6">
      <legend className="sr-only">Your feedback</legend>
      {children}
    </fieldset>
  );
}

function Pills({ label, name, options, value, onChange }: { label: string; name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[15px] font-bold">{label}</p>
      <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label={label}>
        {options.map((o) => {
          const on = value === o;
          return (
            <label
              key={o}
              className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-[18px] py-2.5 text-base ${
                on
                  ? "border-[var(--sm-pine)] bg-[var(--sm-pine)] font-bold text-[var(--sm-paper)]"
                  : "border-[var(--sm-line)] bg-[var(--sm-paper)]"
              }`}
            >
              <input type="radio" name={name} value={o} checked={on} onChange={() => onChange(o)} className="sr-only" />
              {o}
            </label>
          );
        })}
      </div>
    </div>
  );
}

function Text({ label, name, placeholder, area = false }: { label: string; name: string; placeholder: string; area?: boolean }) {
  return (
    <label className="flex flex-col gap-1.5 text-[15px] font-bold">
      {label}
      {area ? (
        <textarea name={name} rows={4} placeholder={placeholder} className={`${field} resize-y`} />
      ) : (
        <input type="text" name={name} placeholder={placeholder} className={field} />
      )}
    </label>
  );
}

export function Proposal() {
  const [logo, setLogo] = useState("");
  const [tagline, setTagline] = useState("");
  const [colors, setColors] = useState("");
  const [d, setD] = useState("");
  const [toile, setToile] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "offline">("idle");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!FORMSPREE_ID) {
      setStatus("offline");
      return;
    }
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    data.set("products", data.getAll("products").join(", "));
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={send}>
      <input type="hidden" name="_subject" value="SaylorMade proposal feedback" />
      <main className="mx-auto max-w-[1040px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16">
        <header className="flex flex-col gap-3 pb-12">
          <p className="sm-badge text-[13px] text-[var(--sm-pine)]">Brand &amp; Website Proposal</p>
          <h1 className="sm-display text-[56px] leading-none sm:text-[88px]">
            Saylor<span className="font-medium text-[var(--sm-clay-text)] italic">Made</span>
          </h1>
          <div className="w-full max-w-[440px] border-t-[3px] border-dashed border-[var(--sm-clay-text)]" aria-hidden />
          <p className="sm-note text-[30px] text-[var(--sm-clay-text)]">stitched in the Ozarks</p>
        </header>

        <Section id="hi" title="Hi! Here's the plan for SaylorMade">
          <div className="flex max-w-[680px] flex-col gap-4 text-lg leading-relaxed">
            <p>
              This proposal covers two things: a new brand for SaylorMade and the layout for a new website. Nothing here
              is final. It&apos;s a direction for you to react to.
            </p>
            <p>
              As you scroll, there&apos;s a dashed box under each part. Pick, check, or type as you go
              (skip anything you&apos;re not sure about), then hit <strong>Send my feedback</strong> at the bottom.
            </p>
          </div>
        </Section>

        <Section id="direction" title="Ozark sunsets, linen and thread">
          <p className="max-w-[680px] text-lg leading-relaxed">
            <strong>Vibe:</strong> Ozark sunsets, linen and thread, handmade, stamped badges, natural movement. Warm and a
            little vintage, so it feels local and personal instead of corporate. One brand, two product lines:
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-3 rounded-[20px] bg-[var(--sm-pine)] p-7 text-[var(--sm-linen)]">
              <h3 className="sm-display text-[32px]">SaylorMade Workwear</h3>
              <p className="sm-note text-[26px] text-[var(--sm-blush)]">&ldquo;Your logo, stitched right.&rdquo;</p>
              <p className="text-base leading-relaxed">
                Corporate hats and custom patches, plus company shirts, for local businesses, crews, schools, churches,
                and teams. Straight talk: clear quotes, real turnaround times, proof before stitching.
              </p>
            </div>
            <div className="flex flex-col gap-3 rounded-[20px] bg-[var(--sm-blush)] p-7">
              <h3 className="sm-display text-[32px]">SaylorMade Homespun</h3>
              <p className="sm-note text-[26px] text-[#6e3826]">&ldquo;Stitched in the Ozarks.&rdquo;</p>
              <p className="text-base leading-relaxed">
                Flour sack towels, aprons, and patches. For gift shoppers, locals, and visitors who want a piece of the
                Ozarks.
              </p>
            </div>
          </div>
          <YourTake>
            <div className="flex flex-col gap-2">
              <p className="text-[15px] font-bold">What you&apos;ll sell (uncheck anything that&apos;s not right)</p>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3">
                {PRODUCTS.map((p) => (
                  <label
                    key={p}
                    className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[var(--sm-line)] bg-[var(--sm-paper)] px-4 py-2.5 text-[17px]"
                  >
                    <input type="checkbox" name="products" value={p} defaultChecked className="h-5 w-5 accent-[var(--sm-pine)]" />
                    {p}
                  </label>
                ))}
              </div>
            </div>
            <Text label="Anything else you'll sell?" name="products_other" placeholder="Like baby bibs or tote bags" />
            <Pills label="The tagline “stitched in the Ozarks”" name="tagline" options={["Keep it", "Try something else"]} value={tagline} onChange={setTagline} />
            <Text label="Notes (optional)" name="direction_notes" placeholder="Your tagline idea, or thoughts on the two lines" />
          </YourTake>
        </Section>

        <aside className="sm-stitch py-12">
          <div className="rounded-2xl border-2 border-dashed border-[var(--sm-clay)] bg-[var(--sm-paper)] p-6 text-base leading-relaxed sm:p-7">
            <p className="sm-badge mb-2 text-xs text-[var(--sm-clay-text)]">Before you look at the artwork</p>
            <p className="sm-display mb-3 text-2xl">These are mock-ups. I just need a direction first.</p>
            <p>
              The logos, textures, and toile below are rough mock-ups to show a direction. Once you pick what you like,
              the artwork gets redrawn as finished, original art. Some pieces (the fireflies, acorns, and thistles) are
              Adobe Stock art, and Adobe Stock&apos;s license doesn&apos;t allow stock art inside a logo or trademark,
              so those get redrawn no matter what. The cottage, the barn, and the mountain and river logos are my own drawings. Stock art can work in
              packaging and patterns, but printing it on products you sell can need an extended license, so we&apos;ll
              check each file before it goes anywhere.
            </p>
          </div>
        </aside>

        <Section id="logos" title="Logos">
          <p className="text-base text-[var(--sm-muted)]">Tap the one that feels most like SaylorMade. Pick a single logo or one of the sets below them.</p>
          <div className="grid gap-5 md:grid-cols-3">
            {LOGOS.map(({ name, letter, use, Art }) => {
              const on = logo === name;
              return (
                <label
                  key={name}
                  className={`flex cursor-pointer flex-col items-center gap-3 rounded-2xl bg-[var(--sm-paper)] p-5 text-center ${
                    on ? "border-[3px] border-[var(--sm-clay)] shadow-[0_0_0_4px_#f3dcd2]" : "border border-[var(--sm-line)]"
                  }`}
                >
                  <input type="radio" name="logo" value={name} checked={on} onChange={() => setLogo(name)} className="sr-only" />
                  <Art p={`logo-${letter}`} />
                  <span className="text-lg font-bold">
                    {letter} · {name}
                  </span>
                  <span className="text-[15px] leading-relaxed text-[var(--sm-muted)]">{use}</span>
                  <span
                    className={`mt-auto rounded-full px-4 py-1.5 text-sm font-bold ${
                      on ? "bg-[var(--sm-clay)] text-[var(--sm-paper)]" : "border border-[var(--sm-line)] text-[var(--sm-muted)]"
                    }`}
                  >
                    {on ? "My pick" : "Pick this one"}
                  </span>
                </label>
              );
            })}
          </div>
          <p className="pt-4 text-base text-[var(--sm-muted)]">
            Or one of these mountain and river sets. Each set is two takes on the same idea.
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            {PAIRS.map(({ name, letter, use, arts }) => {
              const on = logo === name;
              return (
                <label
                  key={name}
                  className={`flex cursor-pointer flex-col items-center gap-3 rounded-2xl bg-[var(--sm-paper)] p-5 text-center ${
                    on ? "border-[3px] border-[var(--sm-clay)] shadow-[0_0_0_4px_#f3dcd2]" : "border border-[var(--sm-line)]"
                  }`}
                >
                  <input type="radio" name="logo" value={name} checked={on} onChange={() => setLogo(name)} className="sr-only" />
                  <div className="grid w-full grid-cols-2 gap-3">
                    {arts.map(({ label, Art }) => (
                      <div key={label} className="flex flex-col items-center gap-1">
                        <Art p={`logo-${label}`} />
                        <span className="sm-badge text-sm tracking-[0.2em] text-[var(--sm-pine)]">{label}</span>
                      </div>
                    ))}
                  </div>
                  <span className="text-lg font-bold">
                    {letter} · {name}
                  </span>
                  <span className="text-[15px] leading-relaxed text-[var(--sm-muted)]">{use}</span>
                  <span
                    className={`mt-auto rounded-full px-4 py-1.5 text-sm font-bold ${
                      on ? "bg-[var(--sm-clay)] text-[var(--sm-paper)]" : "border border-[var(--sm-line)] text-[var(--sm-muted)]"
                    }`}
                  >
                    {on ? "My pick" : "Pick this set"}
                  </span>
                </label>
              );
            })}
          </div>
          <YourTake>
            <Text label="Notes (optional)" name="logo_notes" placeholder="Picked a set? Tell me which one of the two you like more, or which parts to mix." />
          </YourTake>
        </Section>

        <Section id="colors" title="Colors">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {COLORS.map((c) => (
              <div key={c.hex} className="flex flex-col gap-1.5">
                <div className="h-24 rounded-xl border border-[var(--sm-line)]" style={{ background: c.hex }} />
                <p className="text-[15px] font-bold">{c.name}</p>
                <p className="text-sm text-[var(--sm-muted)]">{c.hex}</p>
              </div>
            ))}
          </div>
          <YourTake>
            <Pills label="How do the colors feel?" name="colors" options={["Love them", "Mostly, a few tweaks", "Not quite"]} value={colors} onChange={setColors} />
            <Text label="Notes (optional)" name="color_notes" placeholder="Any color to add, drop, or swap?" />
          </YourTake>
        </Section>

        <Section id="type" title="Fonts">
          <div className="flex flex-col rounded-2xl bg-[var(--sm-paper)] px-6 py-2">
            {[
              { role: "Headlines", name: <span className="sm-display text-2xl">Fraunces</span>, sample: <span className="sm-display text-[34px] leading-tight sm:text-[42px]">Stitched in the Ozarks</span> },
              { role: "Badge caps", name: <span className="text-xl" style={{ fontFamily: "var(--font-sm-marcellus), serif" }}>Marcellus SC</span>, sample: <span className="sm-badge text-lg sm:text-[22px]">SaylorMade · Ozark Embroidery</span> },
              { role: "Body", name: <span className="text-[22px] font-medium">Karla</span>, sample: <span className="text-lg leading-relaxed">Custom hats, patches, flour sack towels, and aprons, made to order by a small shop in the Ozarks.</span> },
              { role: "Accent", name: <span className="sm-note text-3xl text-[var(--sm-clay-text)]">Caveat</span>, sample: <span className="sm-note text-[34px] text-[var(--sm-clay-text)]">made with love, one stitch at a time</span> },
            ].map((f, i) => (
              <div
                key={f.role}
                className={`grid items-center gap-2 py-4 sm:grid-cols-[170px_1fr] sm:gap-6 ${i < 3 ? "border-b-2 border-dashed border-[var(--sm-clay)]" : ""}`}
              >
                <div className="flex flex-col gap-1">
                  <p className="sm-badge text-xs text-[var(--sm-pine)]">{f.role}</p>
                  {f.name}
                </div>
                {f.sample}
              </div>
            ))}
          </div>
          <p className="text-sm text-[var(--sm-muted)]">All four are free Google Fonts, licensed for commercial use. The script on the Cottage Hoop is Pacifico, also a free Google Font, used only in that logo.</p>
          <YourTake>
            <Pills label="The curly “d” in Made" name="fonts" options={["Keep it", "Make it plainer"]} value={d} onChange={setD} />
            <Text label="Notes (optional)" name="font_notes" placeholder="Anything you'd change?" />
          </YourTake>
        </Section>

        <Section id="textures" title="Textures & the Ozark toile">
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
          <YourTake>
            <Pills label="The textures and toile" name="toile" options={["Love them", "Some of them", "Not for me"]} value={toile} onChange={setToile} />
            <Text label="Notes (optional)" name="texture_notes" placeholder="Which ones? Anything you'd add to the toile?" />
          </YourTake>
        </Section>

        <Section id="website" title="Every page on the new site">
          <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <div className="min-w-[820px]">
              <SitemapDiagram />
            </div>
          </div>
          <p className="text-sm text-[var(--sm-muted)] sm:hidden">Scroll sideways to see the whole map.</p>
          <YourTake>
            <Text label="Anything missing from the site? (optional)" name="site_notes" placeholder="A page you want, or one you don't need" />
          </YourTake>
        </Section>

        <Section id="switch" title="The website switch">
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

        <Section id="next" title="Next steps">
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

        <Section id="details" title="A few details for the website">
          <YourTake>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
              <Text label="Order minimum" name="minimum" placeholder="e.g. 12 pieces" />
              <Text label="Turnaround time" name="turnaround" placeholder="e.g. 2 weeks" />
              <Text label="Setup or digitizing fee" name="setup_fee" placeholder="e.g. $25 per logo" />
            </div>
            {PHOTOS_URL && (
              <p className="text-base">
                Photos of your work go here:{" "}
                <a href={PHOTOS_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-[var(--sm-pine)] underline">
                  shared photo folder
                </a>
              </p>
            )}
            <Text label="Anything else?" name="notes" placeholder="Questions, ideas, or things you saw that you love" area />
          </YourTake>

          <div className="flex flex-col items-start gap-3 pt-2" aria-live="polite">
            {status === "sent" ? (
              <p className="sm-display text-[26px] text-[var(--sm-pine)]">Thank you! Kt has your feedback.</p>
            ) : (
              <>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="min-h-[52px] cursor-pointer rounded-full bg-[var(--sm-clay)] px-8 py-3.5 text-lg font-bold text-[var(--sm-paper)] disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send my feedback"}
                </button>
                <p className="text-sm text-[var(--sm-muted)]">
                  {status === "error"
                    ? "That didn't go through. Try again, or just text Kt."
                    : status === "offline"
                      ? "The form isn't connected yet. Text Kt your thoughts for now."
                      : "Sends everything you picked and typed on this page straight to Kt. You can send more than once."}
                </p>
              </>
            )}
          </div>
        </Section>
      </main>
      <footer className="flex flex-col items-center gap-2 px-5 pb-6 text-sm text-[var(--sm-muted)]">
        <p>
          Prepared by{" "}
          <Link href="/" className="font-bold text-[var(--sm-pine)] underline">
            Kt Saylor
          </Link>
        </p>
      </footer>
    </form>
  );
}
