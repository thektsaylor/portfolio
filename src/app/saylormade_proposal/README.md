# /saylormade_proposal

Brand + website proposal for SaylorMade. Lives at ktsaylor.com/saylormade_proposal, kept out of search.

## files

- `page.tsx`: fonts, metadata, and the stripes. barely touched.
- `Proposal.tsx`: all the words, and the form. the whole page is the form: a dashed feedback box sits under each part, and one send button at the bottom posts everything to Formspree.
- `SitemapDiagram.tsx`: the website sitemap as one svg, generated from the brand board's sitemap.
- `Logos.tsx`: the three logo concepts as inline svg, so their text uses the page fonts.
- `saylormade.css`: tea towel background, flour sack stripes, stitch lines. this page only.
- images live in `public/saylormade/`.

## turning the form on

1. make a free form at formspree.io pointed at your email
2. paste its id (the part after `/f/`) into `FORMSPREE_ID` in `Proposal.tsx`
3. optional: paste a shared Google Drive folder link into `PHOTOS_URL` for photos of her work

Until `FORMSPREE_ID` is set, the button tells her to text you instead. `vercel.json` allows `https://formspree.io` in `connect-src` so the post isn't blocked.

## keeping it out of search

- `page.tsx` sets `noindex, nofollow, noarchive` and its own canonical.
- `vercel.json` sends `X-Robots-Tag: noindex, nofollow, noarchive` for `/saylormade_proposal`.
- not in `sitemap.ts`, `llms.txt` or the nav. don't add it.

## removing it

1. delete this folder and `public/saylormade/`
2. in `vercel.json`, delete the `/saylormade_proposal` header block and `https://formspree.io` from `connect-src`
