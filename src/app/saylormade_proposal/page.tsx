import type { Metadata } from "next";
import { Caveat, Fraunces, Karla, Marcellus_SC, Pacifico } from "next/font/google";
import { Proposal } from "./Proposal";
import "./saylormade.css";

// SaylorMade brand + website proposal for a client. everything lives in this folder,
// plus the images in public/saylormade and the header + CSP line in vercel.json.
// the page itself is the feedback form: see Proposal.tsx.

const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-sm-fraunces" });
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

export default function SaylorMadeProposal() {
  return (
    <div
      className={`sm-page min-h-screen ${fraunces.variable} ${marcellus.variable} ${karla.variable} ${caveat.variable} ${pacifico.variable}`}
      data-no-stamps
    >
      <div className="sm-stripes" aria-hidden />
      <Proposal />
      <div className="sm-stripes flip" aria-hidden />
    </div>
  );
}
