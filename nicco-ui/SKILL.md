---
name: nicco-ui
description: "Nicco's design system reference. Use when generating any document (PDF, DOCX, PPTX, HTML) to ensure visual consistency with his web projects. Trigger for: styling documents, creating PDFs, making presentations, formatting reports, or any output that should match Nicco's brand."
---

# nicco-ui — Design System Reference

Use this reference when generating any document (PDF, DOCX, PPTX, HTML) for Nicco. These tokens ensure visual consistency with his web projects.

## Typography

- **Body font:** InterVariable, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
- **Data font (monospace):** ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace
- **Base size:** 14px (0.875rem)
- **Scale:** 12px / 13px / 14px / 16px / 20px / 24px / 32px
- **Heading weight:** 600
- **Body weight:** 400
- **Line height:** 1.5 (body), 1.25 (headings)
- Use tabular-nums (font-variant-numeric: tabular-nums) for any numeric data

## Colors — Default (Neutral)

| Token | Value | Use |
|-------|-------|-----|
| text-primary | #222 | Main body text |
| text-secondary | #555 | Paragraphs, descriptions |
| text-muted | #666 | Labels, captions |
| text-faint | #999 | Placeholders, disabled |
| bg-page | #eee | Page/canvas background |
| bg-body | #fff | Content area |
| bg-surface | #fafafa | Cards, nav, table headers |
| bg-muted | #f5f5f5 | Hover states, code blocks |
| border-solid | #c9c9c9 | Table accents |
| border-dashed | #dcdcdc | Section dividers (dashed) |
| border-light | #e5e5e5 | Card borders, row dividers |
| link | #0063e5 | Links |
| accent | #003e92 | Primary buttons |
| success | #2e7d32 | Positive states |
| warning | #f57c00 | Caution, required fields |
| error | #c00 | Errors |

## Colors — Green Theme

- accent: #2e7d32, accent-hover: #1b5e20
- link: #2e7d32
- table-accent: #81c784
- tint: hsla(120, 25%, 50%, 0.06)

## Colors — Lavender Theme

- accent: #5c4f9e, accent-hover: #483d8b
- link: #5c4f9e
- table-accent: #b39ddb
- tint: hsla(260, 30%, 55%, 0.06)

## Spacing

4px base grid: 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64

## Border Radius

- sm: 2px (badges)
- base: 3px (buttons, inputs)
- md: 4px (cards, code blocks)
- lg: 6px (larger containers)

## Shadows

Offset, no blur: `2px 2px #dcdcdc`

## Key Patterns

1. **Dashed dividers** — Section breaks use `1px dashed #dcdcdc`, not solid lines
2. **Left accent stripe** — Tables and notices have a 4px left border in the accent color
3. **Box shadow offset** — Tables get a subtle `2px 2px` shadow with no blur
4. **Compact padding** — 12px / 16px is the standard cell/card padding
5. **Max width** — Content maxes at 60rem (960px)
6. **Data in mono** — Any numbers, prices, stats use the monospace font with tabular-nums

## When Generating Documents

- PDFs: Use these exact hex values, font sizes, and spacing
- DOCX: Map tokens to Word styles (Heading 1 = 24px/600, Body = 14px/400)
- HTML: Reference the CSS variables directly via the nicco-ui stylesheet
- Tables: Always include the left accent border and dashed top border
