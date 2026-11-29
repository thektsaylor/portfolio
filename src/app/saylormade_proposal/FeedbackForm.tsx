"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { HoopLogo, MonogramLogo, StampLogo } from "./Logos";

// the form posts to Formspree (the site is static, so there's no server of its own).
// paste the form id from formspree.io here, e.g. "xabcdwxy". until then the button says it isn't connected.
const FORMSPREE_ID = "";
// a shared Google Drive folder for photos of her work. leave "" to hide the link.
const PHOTOS_URL = "";

const PALETTE = ["#e8b9a6", "#d98b5f", "#b8674a", "#3f5b4a", "#5e7b83", "#a39a8c", "#f4ede3", "#2e2a26"];
const PRODUCTS = ["Corporate hats", "Custom patches", "Flour sack towels", "Aprons"];
const LOGOS = [
  { key: "Cottage Hoop", job: "Main logo", Art: HoopLogo },
  { key: "Firefly Stamp", job: "Workwear", Art: StampLogo },
  { key: "SM Monogram", job: "Small spaces", Art: MonogramLogo },
];

const field =
  "w-full rounded-[10px] border border-[var(--sm-line)] bg-[var(--sm-paper)] px-3.5 py-3 text-base text-[var(--sm-ink)] placeholder:text-[#8c8378]";

function Step({ n, title, sub, children }: { n: number; title: string; sub?: string; children: ReactNode }) {
  return (
    <fieldset className="sm-stitch flex min-w-0 flex-col gap-4 border-x-0 border-b-0 py-8">
      <legend className="sr-only">{title}</legend>
      <div className="flex flex-col gap-1">
        <p className="sm-badge text-[13px] text-[var(--sm-pine)]">Step {n}</p>
        <h3 className="sm-display text-[30px] leading-tight">{title}</h3>
        {sub && <p className="text-base text-[var(--sm-muted)]">{sub}</p>}
      </div>
      {children}
    </fieldset>
  );
}

function Pills({ name, options, value, onChange }: { name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label={name}>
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
  );
}

function Text({ label, name, placeholder, area = false }: { label: string; name: string; placeholder: string; area?: boolean }) {
  return (
    <label className="flex flex-col gap-1.5 text-[15px] font-bold">
      {label}
      {area ? (
        <textarea name={name} rows={4} placeholder={placeholder} className={`${field} resize-y font-normal`} />
      ) : (
        <input type="text" name={name} placeholder={placeholder} className={`${field} font-normal`} />
      )}
    </label>
  );
}

export function FeedbackForm() {
  const [logo, setLogo] = useState("Cottage Hoop");
  const [colors, setColors] = useState("");
  const [d, setD] = useState("");
  const [tagline, setTagline] = useState("");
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
    <form onSubmit={send} className="flex flex-col">
      <input type="hidden" name="_subject" value="SaylorMade proposal feedback" />

      <Step n={1} title="Pick your main logo" sub="Tap the one that feels most like SaylorMade.">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
          {LOGOS.map(({ key, job, Art }) => {
            const on = logo === key;
            return (
              <label
                key={key}
                className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl bg-[var(--sm-paper)] p-5 ${
                  on ? "border-[3px] border-[var(--sm-clay)] shadow-[0_0_0_4px_#f3dcd2]" : "border border-[var(--sm-line)]"
                }`}
              >
                <input type="radio" name="logo" value={key} checked={on} onChange={() => setLogo(key)} className="sr-only" />
                <Art p={`form-${key.replace(/\s/g, "")}`} />
                <span className="sm-display text-xl">{key}</span>
                <span className="sm-badge text-xs text-[var(--sm-pine)]">{job}</span>
              </label>
            );
          })}
        </div>
        <Text label="Notes (optional)" name="logo_notes" placeholder="Want to mix two? Tell me which parts." />
      </Step>

      <Step n={2} title="The colors" sub="The Ozark sunset palette.">
        <div className="flex flex-wrap gap-2">
          {PALETTE.map((c) => (
            <div key={c} className="h-14 min-w-[60px] flex-1 rounded-[10px] border border-[var(--sm-line)]" style={{ background: c }} />
          ))}
        </div>
        <Pills name="colors" options={["Love them", "Mostly, a few tweaks", "Not quite"]} value={colors} onChange={setColors} />
        <Text label="Notes (optional)" name="color_notes" placeholder="Any color to add, drop, or swap?" />
      </Step>

      <Step n={3} title="The fonts" sub="Headlines, badge lettering, everyday text, and notes.">
        <div className="flex flex-wrap items-baseline gap-6 rounded-xl border border-[var(--sm-line)] bg-[var(--sm-paper)] px-5 py-4">
          <span className="sm-display text-[34px]">
            Saylor<span className="italic font-medium text-[var(--sm-clay-text)]">Made</span>
          </span>
          <span className="sm-badge text-lg">Ozark Embroidery</span>
          <span className="text-[17px]">Karla for everyday text</span>
          <span className="sm-note text-[26px] text-[var(--sm-clay-text)]">little notes</span>
        </div>
        <Pills name="fonts" options={["Keep the curly d in Made", "Make the d plainer"]} value={d} onChange={setD} />
        <Text label="Notes (optional)" name="font_notes" placeholder="Anything you'd change?" />
      </Step>

      <Step n={4} title="What you'll sell" sub="Uncheck anything that's not right.">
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
        <Text label="Anything else?" name="products_other" placeholder="Like baby bibs or tote bags" />
      </Step>

      <Step n={5} title="The tagline">
        <p className="sm-note text-[34px] text-[var(--sm-clay-text)]">stitched in the Ozarks</p>
        <Pills name="tagline" options={["Keep it", "Try something else"]} value={tagline} onChange={setTagline} />
        <Text label="Notes (optional)" name="tagline_idea" placeholder="Your idea for a tagline" />
      </Step>

      <Step n={6} title="Business details" sub="These go on the website.">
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
      </Step>

      <Step n={7} title="Anything else?" sub="Questions, ideas, or things you saw that you love.">
        <Text label="Your notes" name="notes" placeholder="Type anything here" area />
      </Step>

      <div className="sm-stitch flex flex-col items-start gap-3 pt-7" aria-live="polite">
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
                  : "Goes straight to Kt's email. You can send more than once."}
            </p>
          </>
        )}
      </div>
    </form>
  );
}
