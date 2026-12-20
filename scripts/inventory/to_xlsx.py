"""Turn crawl.mjs JSON into inventory workbooks: one per section (main site, blog).

Usage: python3 scripts/inventory/to_xlsx.py inventory-out/site.json inventory-out/
Writes main-site-inventory.xlsx and blog-inventory.xlsx. Upload them to Drive 06 SEO data (converted to Sheets).
Each workbook: README, Summary, Issues (with Status), then one tab per URL.
Search Console columns are left blank for the GSC/Ahrefs import step.
"""
import json
import sys
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font

src = json.load(open(sys.argv[1]))
outdir = Path(sys.argv[2] if len(sys.argv) > 2 else "inventory-out")
bold = Font(bold=True)


def tab_name(url, used):
    name = ("home" if url == "/" else url.strip("/").replace("/", " > "))[:31]
    base, n = name, 2
    while name in used:
        name = f"{base[:28]} {n}"
        n += 1
    used.add(name)
    return name


def header(ws, cols):
    ws.append(cols)
    for c in ws[1]:
        c.font = bold
    ws.freeze_panes = "A2"


def build(section, pages, path):
    wb = Workbook()
    readme = wb.active
    readme.title = "README"
    for line in [
        [f"{section} inventory"],
        [f"Crawled {src['crawledAt']} from {src['base']} (built site on the rebrand branch)."],
        ["Rebuild: see scripts/inventory/crawl.mjs and to_xlsx.py in the repo."],
        ["Issues tab is a living list: change Status (Open, In PR, Fixed, Won't fix), never delete rows."],
        ["Search Console columns stay blank until the site is verified in Search Console; Ahrefs estimates go in 06 SEO data."],
        ["Verdict column: Keep, Improve, Merge, Retire (retire only after content is filed in the Drive knowledge base)."],
    ]:
        readme.append(line)
    readme["A1"].font = Font(bold=True, size=14)
    readme.column_dimensions["A"].width = 120

    summ = wb.create_sheet("Summary")
    header(summ, ["URL", "Tab", "Title", "Title length", "H1", "Words", "Canonical", "Schema types", "In sitemap",
                  "Internal links", "CTAs", "Images", "Images without alt", "OG image", "GSC clicks (90d)",
                  "GSC impressions (90d)", "Avg position", "Issue count", "Verdict"])
    iss = wb.create_sheet("Issues")
    header(iss, ["#", "URL", "Issue", "Found", "Status", "Fix / PR", "Notes"])
    used, n = {"README", "Summary", "Issues"}, 0
    for p in pages:
        t = tab_name(p["url"], used)
        if p.get("status") != 200:
            summ.append([p["url"], "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", len(p["issues"]), ""])
        else:
            summ.append([
                p["url"], t, p["title"], p["titleLength"], " | ".join(p["h1"]), p["wordCount"], p["canonical"],
                ", ".join(p["schema"]), "Yes" if p["inSitemap"] else "No", len(p["internalLinks"]), len(p["ctas"]),
                len(p["images"]), sum(1 for i in p["images"] if i["alt"] is None), p["ogImage"] or "", "", "", "",
                len(p["issues"]), "",
            ])
        for i in p["issues"]:
            n += 1
            iss.append([n, p["url"], i, src["crawledAt"][:10], "Open", "", ""])
        if p.get("status") != 200:
            continue
        ws = wb.create_sheet(t)
        ws.column_dimensions["A"].width = 24
        ws.column_dimensions["B"].width = 90
        ws.column_dimensions["C"].width = 40
        rows = [
            ("URL", p["url"]), ("Title", p["title"]), ("Title length", p["titleLength"]),
            ("Meta description", p["metaDescription"]), ("Meta length", p["metaDescriptionLength"]),
            ("Robots", p["robots"] or "(default: index, follow)"), ("Canonical", p["canonical"]),
            ("Word count", p["wordCount"]), ("Schema (JSON-LD)", "\n".join(p["schema"])),
            ("OG title", p["ogTitle"]), ("OG image", p["ogImage"]),
            ("GSC clicks (90d)", ""), ("GSC impressions (90d)", ""), ("GSC avg position", ""),
            ("Target keyword (owner map)", ""), ("Verdict", ""), ("Notes", ""),
        ]
        for k, v in rows:
            ws.append([k, v])
        ws.append([])
        ws.append(["Headings"])
        for h in p["h1"]:
            ws.append(["H1", h])
        for h in p["h2"]:
            ws.append(["H2", h])
        ws.append([])
        ws.append(["Internal links", "Anchor text", "Target"])
        for l in p["internalLinks"]:
            ws.append(["CTA" if l in p["ctas"] else ("main" if l["inMain"] else "nav/footer"), l["text"], l["href"]])
        ws.append([])
        ws.append(["External links", "Anchor text", "Target"])
        for l in p["externalLinks"]:
            ws.append(["", l["text"], l["href"]])
        ws.append([])
        ws.append(["Images", "src", "alt"])
        for im in p["images"]:
            ws.append([f"{im['width']}x{im['height']}", im["src"], "(missing)" if im["alt"] is None else im["alt"]])
        for row in ws.iter_rows():
            for c in row:
                c.alignment = Alignment(wrap_text=True, vertical="top")
            if row[0].value in ("Headings", "Internal links", "External links", "Images"):
                for c in row:
                    c.font = bold
    wb.save(path)
    print(path, len(pages), "pages,", n, "issues")


outdir.mkdir(parents=True, exist_ok=True)
pages = src["pages"]
build("Main site", [p for p in pages if not p["url"].startswith("/blog/")], outdir / "main-site-inventory.xlsx")
build("Blog", [p for p in pages if p["url"].startswith("/blog/")], outdir / "blog-inventory.xlsx")
