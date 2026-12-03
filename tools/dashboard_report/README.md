# /dashboard_report

Anonymized client SEO dashboard with a Monthly report tab. Lives at ktsaylor.com/dashboard_report, kept out of search.

## files

- `public/dashboard_report/`: the whole page, plain static files. `index.html` is the dashboard, `heat-map.html` the interactive heat map (served at `/dashboard_report/heat-map`), `reports/<yyyy-mm>/index.html` one monthly report each (served at `/dashboard_report/reports/<yyyy-mm>`). Vercel serves `.html` files without the extension, so link to them that way.
- `public/dashboard_report/vendor/`: d3 7.8.5 and the DM Sans font, hosted here because the site's CSP blocks outside scripts and fonts.
- `vercel.json`: `/dashboard_report` rewrites to its `index.html`, and these pages get their own headers: same as the rest of the site, except `frame-ancestors 'self'` and `X-Frame-Options: SAMEORIGIN` so the Monthly report tab can show the report in a frame, plus `X-Robots-Tag: noindex`.

## add a month

1. Anonymize the report. It swaps the client, owners, phone and competitors for placeholders and stops if any are left:

   ```bash
   python3 -I tools/dashboard_report/anonymize_report.py <report index.html> <heat map jpg> public/dashboard_report/reports/<yyyy-mm>/index.html
   ```

   The heat map jpg is the report's heat map with the client's map pin label cropped off.
   If the new report names other competitors, add them to `swaps` in the script first.
2. Add `{ month: "<yyyy-mm>", label: "<Month yyyy>" }` to the top of `REPORTS` in `public/dashboard_report/js/d9.js`.

## keeping it out of search

Noindex header and meta tag on every page. Not in `sitemap.ts`, `llms.txt` or the nav; don't add it.
