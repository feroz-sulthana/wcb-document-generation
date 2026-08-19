# WCB Document Generation Assignment

Two documents rebuilt with plain **HTML / CSS / JavaScript** (no frameworks, no build step)
to resemble the two supplied WCB Manitoba PDFs:

1. `progress-report.html` — Worker Progress Report
2. `expense-report.html` — Medical & Travel Expense Request

Open `index.html` in a browser to get to both, or open either file directly. Everything
runs client-side — no server needed.

## How to run

```
git clone <this-repo>
cd wcb-forms
# just open index.html in a browser, e.g.
open index.html          # macOS
start index.html         # Windows
python3 -m http.server    # or serve it, then visit localhost:8000
```

## Project structure

```
wcb-forms/
├── index.html              landing page linking both docs
├── progress-report.html    Worker Progress Report shell
├── expense-report.html     Medical & Travel Expense Request shell
├── style.css               shared header/footer/page/table styling
├── paginate.js              small weight-based pagination engine (shared)
├── progress-report.js      builds Progress Report blocks from data, paginates, renders
├── expense-report.js       builds Expense Request tables from data, paginates, renders
├── data/
│   ├── progress-data.js    3 sample data sets for the Progress Report
│   └── expense-data.js     3 sample data sets for the Expense Request
└── assets/
    └── wcb-logo.svg        recreated logo mark (original PDF logo is a proprietary
                             raster image, so a close SVG equivalent was drawn instead)
```

## How the "dynamic data" requirement is satisfied

Each HTML page is just a shell with an empty `<div id="report-root">`. All visible content
(checkbox states, free-text fields, table rows, the header claim number, the footer
Worker App ID / submitted timestamp / page numbers) is generated in JavaScript from a plain
data object and injected into the DOM at render time — nothing is hard-coded in the HTML.

- **Text fields / checkboxes**: rendered by small template functions (e.g. `returnToWorkBlock(d)`,
  `medicalTreatmentBlock(d)`) that read from the data object and decide which checkbox gets the
  "on" state, and whether to show conditional detail rows (e.g. medication name only renders when
  `onMedication` is `true`, matching how a real submission would only have that filled in).
- **Tables**: each table (Prescription Drugs, OTC Drugs, Supplies, Parking, Mileage, Bus/Taxi
  fare) is generated from an array. Zero rows renders a single "No entries submitted for this
  category" row instead of an empty table, so the layout stays clean whether a worker logged one
  expense or ten.
- **Pagination / page numbers**: `paginate.js` breaks the generated content into an ordered list
  of "blocks", estimates each block's rendered height (text blocks scale with character count,
  tables scale with row count), and flows blocks onto page `<div>`s until the next block would
  overflow the usable content height, then starts a new page. `Page X of Y` in the footer is
  computed from however many pages actually got produced — it is **not** a fixed "3" or "2".
- **Multiple sample data sets**: a dropdown at the top of each page (outside the printable area)
  swaps between 3 pre-built data sets so the dynamic behaviour is easy to demo:
  - one that reproduces the exact content from the supplied PDF,
  - one with long free-text answers / many table rows (forces extra pages),
  - one that's mostly blank / has empty tables (collapses cleanly).

## Assumptions made (things the source PDFs left ambiguous)

- The two source PDFs are **submitted, read-only snapshots** of a form (checkboxes and text
  already filled in, plus a "Worker App ID" / submission timestamp footer that only appears on a
  completed submission). I treated this as a *document generator*, not a fillable form — the
  page renders a finished report from a JS data object rather than exposing live `<input>`
  fields the user types into. (An editable variant would just swap `freeText()`/`checkbox()` for
  real form controls bound to the same data object — the render layer wouldn't need to change.)
- The exact WCB logo bitmap isn't reproducible without the original asset, so I recreated a
  close SVG equivalent (same layout: two-person icon + "WCB / Workers Compensation Board of
  Manitoba" wordmark).
- Original page-break locations in the source PDFs (Progress Report = 3 pages, Expense Request =
  2 pages) aren't derived from any rule in the file — they're just where the original renderer
  happened to break. I approximated a "usable content height per page" so the default sample
  data reproduces roughly the same page counts, understanding that this is a best-effort match
  rather than a byte-exact one.
- Conditional detail fields (e.g. "Name of prescribed medication", "Meter Number") are only
  rendered when the related checkbox is "on" — the source PDF always prints the blank line
  regardless, since it's a static form; I judged showing/hiding based on the data to be a more
  faithful demonstration of *dynamic* rendering for this assignment.
- Currency values are stored as pre-formatted strings (`"$20.00"`) in the sample data rather than
  numbers, since the PDFs never show totals/sums — no arithmetic was required.

## Challenges & how they were resolved

- **Reproducing "N pages" without a real PDF/print engine**: a pure-CSS page-break approach
  (`page-break-after`) only works reliably when printing, not for on-screen review. Instead I
  built a small deterministic "block weight" pagination pass in `paginate.js` that runs before
  render, so the page count is correct both on screen and when printed.
- **Keeping both documents visually consistent without duplicating CSS**: pulled the header,
  footer, box, checkbox, and table styling into one shared `style.css` used by both pages, and a
  shared `paginate.js` used by both renderers, so the two documents differ only in their
  block-building logic (`progress-report.js` / `expense-report.js`), not their layout code.
- **Tables with wildly different row counts**: needed the design to hold up whether a table had 0
  rows or 5+ rows without the page looking broken — solved with the "No entries submitted" empty
  state and the weight-based pagination described above.

## AI usage disclosure

Code for both documents was generated with AI assistance (Claude). The prompt used is
reproduced in full below, unedited:

> Write code to generate content similar to the two PDFs attached [Worker Progress Report,
> Medical and Travel Expense Request]. Both the exercises should be complete in all
> aspects — image, header, footer, page numbers, dynamic data, etc. Tech stack: HTML, CSS,
> Javascript.

All resulting files were reviewed, and the assumptions above reflect judgment calls made during
that review. **Record your own follow-up prompts/edits here if you iterate further, and mention
this disclosure in your narrated video per the assignment's submission criteria.**

## Video walkthrough

Per the assignment, a ~2 minute narrated video (with picture-in-picture webcam) is required
**per exercise**, covering: your understanding of the requirement + assumptions, a live demo of
dynamic behaviour (swap the sample data set dropdown to show 1 vs many table rows / short vs long
text and the resulting page-count change), a short code walkthrough, and any challenges hit. Add
the video files or links here before submitting:

- Worker Progress Report walkthrough: [progress-report-walkthrough.mp4](progress-report-walkthrough.mp4.mp4)
- Medical & Travel Expense Request walkthrough: [expense-report-walkthrough.mp4](expense-report-walkthrough.mp4.mp4)
