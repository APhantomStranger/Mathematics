# Mathematics

**The Study Hall** — a six-subject mathematics reference, written cheat-sheet style.

Live site: `https://APhantomStranger.github.io/Mathematics/`

## What this is

261 topics across six subjects. Every topic follows the same shape, borrowing the
"problems before lessons" approach of the Art of Problem Solving books:

- **Try it first** — a problem to attempt before any teaching, with the solution hidden
- the formula
- **What it means** — in plain language
- **Why it works** — the reasoning, not just the rule
- **Worked through** — a short example
- **Concept** — the problem-solving idea worth carrying to other problems
- **Another example**
- **Where people slip** — the common trap

There is a **Cheat Sheets** section (`cheatsheets.html`): 22 reference sheets where every rule comes with worked examples, the reason it works, and a real-life use, plus an interactive multiplication table.

There is also a **Notebook** (`notebook.html`): a stylus-friendly canvas with four pens,
four colours, three erasers, graph / dot / lined / axes paper, shapes, a math-symbol
text tool, a function grapher, undo/redo, multiple pages, autosave and PNG export.

## Subjects

| # | Subject | Topics | Page |
|---|---------|--------|------|
| I | Basic Math | 59 | `basic-math.html` |
| II | Algebra | 56 | `algebra.html` |
| III | Precalculus | 32 | `precalculus.html` |
| IV | The Calculus | 60 | `calculus.html` |
| V | Linear Algebra | 25 | `linear-algebra.html` |
| VI | Differential Equations | 29 | `differential-equations.html` |

## Structure

```
index.html                     home page, six subject buttons
basic-math.html                one page per subject
algebra.html
precalculus.html
calculus.html
linear-algebra.html
differential-equations.html
bookmarks.html                 saved topics (max 40)
notebook.html                  stylus notebook
cheatsheets.html               cheat sheet index + every sheet (assets/sheets.js, assets/sheets/*.js)
rules-of-math.html             the original Rules of Math cheat sheet
search.html                    search across all subjects
assets/
  style.css                    all styling
  common.js                    bookmarks, chrome, topic renderer
  figures.js                   inline SVG diagrams
  notebook.js                  notebook engine
  manifest.js                  subject list and counts
  subjects/*.js                topic content, one file per subject
```

Each subject page loads only its own data file. Bookmarks live in `localStorage`
and are shared across every page.

## Running it

It is a static site with no build step. Open `index.html`, or serve the folder:

```
python -m http.server 8000
```

## Deploying

Settings → Pages → Source: **Deploy from a branch** → Branch: **main** → Folder: **/ (root)**.

## Version

**v2.3** (2026-12-23): Cheat Sheets section: 21 new sheets (206 rules, each with examples, why it works and a real-life use), an interactive 12 × 12 times table, and the original Rules of Math sheet, all linked from the homepage and top menu.

**v2.2** (2026-12-22): Notebook stylus fixes for Android tablets: strokes the browser cuts off keep going, split-second pen dropouts are joined, palm touches are ignored while writing, the page no longer shifts mid-stroke, and a Stylus check readout.

**v2.1** (2026-12-22): Smoother stylus lines in the Notebook (no more broken strokes), plus Pressure and Smoothing settings.

**v2.0** (2026-12-21): Try-it-first problems on every topic, Concept boxes and second examples, 98 new topics (261 total), and the Notebook.

v1.0: first release, 163 topics across six subjects, bookmarks, cheat sheet.
