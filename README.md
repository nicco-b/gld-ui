# GLDN UI

Design library for GLDN ops reports, dashboards, and tools.

## Files

```
gldn.css       ← import this (pulls in everything)
tokens.css     ← design tokens (colors, spacing, type)
grid.css       ← grid overlay + structural classes
base.css       ← reset, text styles, utilities
demo.html      ← visual reference / playground
```

## Quick Start

```html
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="gldn.css">

<div class="g-page">
  <div class="g-fill">
    <div class="g-row t-sys">GLDN Ops</div>
    <div class="g-row-2 t-title">Report Title</div>
    <div class="g-row t-sub">March 2026</div>
  </div>
</div>
```

## Architecture

The grid is an **overlay** drawn on `.g-page::after`. It sits on top of everything.
Background fills (`.g-fill`) sit under the grid. Content rows (`.g-row`) are exactly
one grid cell tall with text centered inside via flexbox.

```
┌─────────────────────────────────┐
│  body (--ground-page)           │
│  ┌───────────────────────────┐  │
│  │  .g-page (content area)   │  │
│  │  ┌─────────────────────┐  │  │
│  │  │  .g-fill (light bg) │  │  │
│  │  │  ┌─────────────────┐│  │  │
│  │  │  │  .g-row (text)  ││  │  │
│  │  │  └─────────────────┘│  │  │
│  │  └─────────────────────┘  │  │
│  │  ┌─────────────────────┐  │  │
│  │  │  .g-page::after     │  │  │ ← GRID (on top, pointer-events:none)
│  │  │  (grid overlay)     │  │  │
│  │  └─────────────────────┘  │  │
│  └───────────────────────────┘  │
└─────────────────────────────────┘
```

## Tuning the Grid

1. Open `demo.html` in browser
2. Open devtools → Elements → `:root`
3. Change `--g` to adjust cell size (try 20-24px)
4. Text should center in cells. If not, tweak font-size.
5. Change `--grid-ln` / `--grid-ln5` opacity for line visibility
6. Change `--ground-fill` to try different panel tints

## Key Classes

### Structure
| Class | What it does |
|---|---|
| `.g-page` | Content container, max 800px, holds grid overlay |
| `.g-fill` | Lighter background panel (under grid) |
| `.g-fill2` | Alternate panel tint |
| `.g-row` | One cell tall, flex centered |
| `.g-row-2` | Two cells tall |
| `.g-row-3` | Three cells tall |
| `.g-sp` | Empty spacer (one cell) |
| `.g-cols` | CSS grid row (add `style="grid-template-columns:..."`) |
| `.g-kpi` | 4-column KPI strip, 3 cells tall |
| `.g-split` | 2-column layout |
| `.g-bar-row` | Energy/bar chart row |

### Text
| Class | Use |
|---|---|
| `.t-sys` | System label (9px, uppercase, muted) |
| `.t-title` | Page title (22px, serif) |
| `.t-sub` | Subtitle |
| `.t-section` | Section name (uppercase, amber) |
| `.t-num` | Section number (italic serif) |
| `.t-th` | Table header |
| `.t-td` | Table data |
| `.t-tot` | Total row |
| `.t-kl` / `.t-kv` / `.t-ks` | KPI label / value / subtext |
| `.t-domain` | Hobby/domain name |
| `.t-note` | Footnote |

### Color & Layout
| Class | Use |
|---|---|
| `.amt` / `.amt.in` / `.amt.al` | Amount (amber / green / red) |
| `.c-amber` / `.c-green` / `.c-red` | Text color |
| `.spread` | Justify space-between |
| `.end` | Right-align |
| `.badge-key` | Amber pill badge |
| `.tag-ok` / `.tag-warn` / `.tag-alert` | Status text |
