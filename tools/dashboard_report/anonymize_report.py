"""Make an anonymized copy of a monthly report for the draft dashboard.

usage: python3 -I anonymize_report.py <report index.html> <cropped heat map jpg> <out index.html>
"""
import base64, re, sys

src, heatmap, out = sys.argv[1:4]
s = open(src, encoding="utf8").read()

# Heat map: swap in the copy cropped above the client's map pin label.
hm = base64.b64encode(open(heatmap, "rb").read()).decode()
s, n = re.subn(r"aspect-ratio: 560 / 750;(.{0,200}?)url\(data:image/webp;base64,[A-Za-z0-9+/=]+",
               lambda m: "aspect-ratio: 560 / 640;" + m.group(1) + "url(data:image/jpeg;base64," + hm, s, count=1, flags=re.S)
assert n == 1, "heat map not found"

# Client logo -> plain placeholder box.
s, n = re.subn(r'<div class="logo-ph" style="[^"]*"><img alt="Luxi Loo Rentals" src="data:image/jpeg;base64,[A-Za-z0-9+/=]+"[^>]*>',
               '<div class="logo-ph">Client logo', s, count=1)
assert n == 1, "logo not found"

# The site's CSP blocks data: fonts, so use the DM Sans file hosted with the dashboard.
s = re.sub(r"src: url\(data:font/woff2;base64,[A-Za-z0-9+/=]+\) format\('woff2'\)",
           "src: url(/dashboard_report/vendor/fonts/dm-sans-latin.woff2) format('woff2')", s)

swaps = [
    ("Justin and Rilee Campbell", "its two owners"),
    ("yours is (479) 310-0791", "yours is the one on your Google profile"),
    ("Luxi Loo Rentals", "Sample Client"),
    ("Royal Thrones of Northwest Arkansas", "Competitor S"),
    ("Arkansas Portable Toilets", "Competitor T"),
    ("Hedge&#x27;s Portable Toilet Rental", "Competitor U"),
    ("Hedge's Portable Toilet Rental", "Competitor U"),
    ("VIP To Go", "Competitor V"),
    ("Rooster Toilets", "Competitor W"),
    ("Bentonville Porta Potty Rentals", "Competitor X"),
    ("Peartree Portable Toilets", "Competitor Y"),
    ("Rogers Portable Toilet Rentals", "Competitor Z"),
    ("Bella Vista Porta Potty Rentals", "Competitor AA"),
    ("restroomtrailerhq.com", "a restroom trailer directory"),
    ("rentalsiteservices.com", "a rental directory"),
    ("PortaPottyFinder", "a porta-potty directory"),
]
for a, b in swaps:
    s = s.replace(a, b)

# Anything left that could identify the client stops the build.
text = re.sub(r"data:[a-z/+]+;base64,[A-Za-z0-9+/=]+", "", s)
left = re.findall(r"(?i).{0,40}(luxi|campbell|rilee|justin|\(\d{3}\) ?\d{3}-\d{4}|royal throne|peartree|rooster|vip to go|hedge).{0,40}", text)
if left:
    sys.exit("identifying text left: %r" % left)
open(out, "w", encoding="utf8").write(s)
print("wrote", out, len(s))
