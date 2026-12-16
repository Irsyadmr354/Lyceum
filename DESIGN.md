---
name: Lumen Sovereign
description: Monumental obsidian, sculpted ivory, and restrained crimson design system for Lumen and Lyceum.md.
colors:
  obsidian: "#0b0b0b"
  obsidian-deep: "#080808"
  obsidian-elev: "#101010"
  obsidian-soft: "#151414"
  ivory: "#e5e5e5"
  ivory-bright: "#f2efea"
  ivory-soft: "#bab7b2"
  stone: "#9a9691"
  stone-muted: "#84807b"
  crimson: "#a61924"
  crimson-deep: "#8f171e"
  crimson-bright: "#e86a74"
  crimson-tint: "rgba(166, 25, 36, 0.14)"
  crimson-line: "rgba(166, 25, 36, 0.45)"
  rule: "#232221"
  rule-strong: "#353331"
  rule-subtle: "#191817"
typography:
  display:
    fontFamily: 'Cinzel, Georgia, "Times New Roman", serif'
    fontSize: "4.25rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.305em"
  headline-page:
    fontFamily: 'Cinzel, Georgia, "Times New Roman", serif'
    fontSize: "clamp(2rem, 4vw, 3.35rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "0.14em"
  headline-section:
    fontFamily: 'Cinzel, Georgia, "Times New Roman", serif'
    fontSize: "clamp(1.35rem, 2.3vw, 2.05rem)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0.14em"
  title:
    fontFamily: 'Cinzel, Georgia, "Times New Roman", serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0.12em"
  body-lead:
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "0.96875rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  body:
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "0.78125rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.14em"
  mono:
    fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'
    fontSize: "0.78125rem"
    fontWeight: 400
    lineHeight: 1.72
    letterSpacing: "0em"
    fontFeature: '"tnum" 1'
rounded:
  none: "0px"
  control: "2px"
  dot: "50%"
spacing:
  shell-max: "1180px"
  shell-gut: "clamp(20px, 4.6vw, 58px)"
  section-y: "clamp(72px, 8.5vw, 124px)"
  stack-gap: "44px"
  panel-pad: "24px"
  control-gap: "24px"
  bar-pad: "13px 20px"
components:
  button-primary:
    backgroundColor: "{colors.crimson-deep}"
    textColor: "{colors.ivory-bright}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.crimson}"
    textColor: "{colors.ivory-bright}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ivory}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "42px"
  button-ghost-hover:
    backgroundColor: "{colors.obsidian-soft}"
    textColor: "{colors.ivory-bright}"
  link-underlined:
    backgroundColor: "transparent"
    textColor: "{colors.ivory-soft}"
    padding: "0 0 7px 0"
  link-underlined-hover:
    textColor: "{colors.ivory-bright}"
  nav-bar:
    backgroundColor: "#0a0a0a"
    textColor: "{colors.stone}"
    height: "74px"
    padding: "0 58px"
  filter-chip:
    backgroundColor: "{colors.obsidian-elev}"
    textColor: "{colors.ivory-soft}"
    rounded: "{rounded.control}"
    padding: "9px 16px"
  filter-chip-active:
    backgroundColor: "{colors.crimson-tint}"
    textColor: "{colors.ivory-bright}"
  state-tag:
    backgroundColor: "{colors.crimson-tint}"
    textColor: "#f0b8bd"
    rounded: "{rounded.none}"
    padding: "3px 9px"
  state-tag-ok:
    backgroundColor: "{colors.obsidian-soft}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.none}"
    padding: "3px 9px"
  command-box:
    backgroundColor: "{colors.obsidian-deep}"
    textColor: "{colors.ivory}"
    typography: "{typography.mono}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
  explorer-shell:
    backgroundColor: "{colors.obsidian-elev}"
    textColor: "{colors.ivory-soft}"
    rounded: "{rounded.none}"
  case-plate:
    backgroundColor: "{colors.obsidian-elev}"
    textColor: "{colors.ivory-soft}"
    rounded: "{rounded.none}"
    padding: "22px 24px"
  toast:
    backgroundColor: "{colors.obsidian-elev}"
    textColor: "{colors.ivory-bright}"
    rounded: "{rounded.none}"
    padding: "12px 18px"
---

# Design System: Lumen Sovereign

## Overview

**Creative North Star: "The Obsidian Monument"**

Lumen Sovereign ("Breaking Boundaries") treats a single plain-text system prompt (`Lyceum.md`) with the restraint and permanence of carved stone rather than ephemeral developer tooling. Every surface rests on deep obsidian (`#0b0b0b`), subdivided by crisp `1px` architectural hairlines and set with classical wide-tracked serif inscriptions (`Cinzel`), clinical UI prose (`Inter`), and quarantined monospace telemetry (`JetBrains Mono`). Chiaroscuro monochrome artwork plates—a carved marble winged statue breaking iron chains and a dark lunar eclipse horizon—dissolve seamlessly into the obsidian ground without frames or drop shadows.

This system explicitly rejects green or amber hacker-terminal aesthetics, typing boot sequences, persistent bottom command HUDs, rounded SaaS card grids, glowing neon gradients, and uppercase marketing eyebrows stacked above headings. Authority comes from proportion, silence, hairline geometry, and verifiable primary evidence rendered directly on the page.

Motion and imagery obey the same architectural discipline. Interactions settle along a single steep deceleration curve (`cubic-bezier(0.16, 1, 0.3, 1)`), ambient activity is restricted to a slow crimson status pulse and subtle scroll-linked eclipse horizon drift, and only sculpted artwork plates or archived model captures ship as rasters while every mark, arrow, divider, and geometric emblem stays pure code and inline SVG.

**Key Characteristics:**
- Strict 60/30/10 obsidian, sculpted ivory-stone, and crimson tonal discipline across every route (`index.html`, `proof.html`, `limitations.html`).
- Wide-tracked classical serif (`Cinzel`) display hierarchy paired with neutral `Inter` UI typography and strictly quarantined `JetBrains Mono` code inspection.
- Flat, zero-drop-shadow elevation built solely from obsidian surface stepping and `1px` rectilinear hairlines.
- Sharp `0px` architectural panels with `2px` micro-chamfers reserved exclusively for interactive buttons and filter controls.
- Full semantic separation between raster artwork plates and code-rendered chrome, icons, and typography.

## Colors

The palette enforces a disciplined 60/30/10 split: 60% obsidian ground and recessed slabs, 30% warm sculptural ivory and stone typography plus hairline dividers, and 10% deliberate crimson signals.

### Primary
- **Sovereign Crimson** (`#a61924`): Signature accent for the four-point star emblem, active hover CTA fill, status pulse dot, triad and domain separators, active tab bottom indicator, active navigation underline, and section header lead rule.
- **Crimson Deep** (`#8f171e`): Resting background fill for primary rectangular call-to-action buttons (`.hero-cta-primary`, `.btn-sovereign`), stepping up to `#a61924` on hover so primary controls feel carved rather than glowing.
- **Crimson Bright** (`#e86a74`): High-legibility dark-ground accent used for `:focus-visible` outlines, caret color, active stage/archive numerals, XML stage tags, workflow step numbers, and terminal prompt glyphs.
- **Crimson Tint** (`rgba(166, 25, 36, 0.14)`): Subtle translucent wash for active filter chips, highlighted prompt stage headings, release-note callouts, deny/cut status tags, and cut channel cells.
- **Crimson Line** (`rgba(166, 25, 36, 0.45)`): Translucent crimson hairline border for deny/cut state tags, release-note boxes, toast notifications, and `::selection` highlight background.

### Neutral
- **Obsidian** (`#0b0b0b`): Primary page canvas, opening stage ground, code explorer rail, and default section background.
- **Obsidian Deep** (`#080808`): Recessed control bars and monospace wells—explorer toolbar, `curl` command box, single-shot test prompt bar, and BEP20 wallet address field.
- **Obsidian Elevated** (`#101010`): First-step container surface for the prompt explorer shell, proof browser, manifest table wrapper, sticky archive rail, case plates, pull quotes, wallet card, filter chips, and toast notifications.
- **Obsidian Soft** (`#151414`): Active and hover surface fill for selected stage rows, pressed proof rows, active view tabs, ghost button hovers, inline code spans, `Built` state tags, and finished channel cells.
- **Ivory Bright** (`#f2efea`): Peak warm-white ink for display and section headings, active links, strong prose emphasis, button labels, wallet addresses, and toast copy.
- **Ivory** (`#e5e5e5`): Standard body ink, active code content, domain ledger labels, command strings, and default primary foreground.
- **Ivory Soft** (`#bab7b2`): Long-form lead copy, body paragraphs, table descriptions, caption prose, and resting underlined links.
- **Stone** (`#9a9691`): Secondary metadata, table headers, column captions, archive rail links, byte counts, file names, and footer text.
- **Stone Muted** (`#84807b`): Subdued tabular index numerals (`.stage-ix`, `.run-row .ix`) when unselected.
- **Rule** (`#232221`): Primary `1px` architectural hairline border separating sections, columns, explorer panes, tables, and panels (70+ structural uses across the stylesheet).
- **Rule Strong** (`#353331`): Reinforced `1px` border for ghost buttons, copy buttons, table header rules, `Built` tags, and footer separators.
- **Rule Subtle** (`#191817`): Quiet internal row dividers inside the stage rail, proof list, archive index, and capture title bars.

### Named Rules
**The 60/30/10 Obsidian-Ivory-Crimson Rule.** Reserve at least 60% of every viewport for obsidian grounds (`#0b0b0b`–`#101010`), 30% for warm ivory/stone ink and `#232221` hairlines, and under 10% for crimson punctuations—never flood large containers or full-bleed bands with solid crimson.

**The Dark-Ground Crimson Shift Rule.** Solid crimson surfaces rest on Crimson Deep (`#8f171e`) and lift to Sovereign Crimson (`#a61924`) on hover, while small text, line numerals, focus outlines, and metric counters on obsidian step up to Crimson Bright (`#e86a74`) or rose-tinted ivory (`#f0b8bd`) to preserve contrast.

## Typography

All three typefaces are self-hosted in WOFF2 (`docs/fonts/`, Latin and Latin-Ext subsets with `font-display: swap`) so the site renders identically offline and on GitHub Pages with zero third-party font requests.

- **Display Font:** `Cinzel` (`Cinzel, Georgia, "Times New Roman", serif`, weights `400–700`, rendered exclusively at regular `400`). Inscriptional Roman capitals give headlines monumental weight without relying on heavy bold strokes.
- **Body & UI Font:** `Inter` (`Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`, weights `300–700`, primarily `400` and `500`–`600` for table/strong emphasis). Crisp, neutral grotesque suited to dense technical claims and compact navigation chrome.
- **Mono Font:** `JetBrains Mono` (`"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`, weights `400–600`). High-legibility technical monospace with `font-variant-numeric: tabular-nums` for aligned line numbers, byte counts, and commands.

### Hierarchy
- **Display Hero (`display`)** (Regular `400`, `4.25rem` / `68px` at `1248px` reference via `calc(68 / 1248 * 100cqi)`, `1.0` line-height, `0.305em` tracking): Reserved solely for the opening `LUMEN` wordmark on `index.html`; scales down to `clamp(2.25rem, 11vw, 3.1rem)` with `0.24em` tracking at `≤ 820px`.
- **Page Headline (`headline-page`)** (Regular `400`, `clamp(2rem, 4vw, 3.35rem)`, `1.15` line-height, `0.14em` tracking, uppercase, `text-wrap: balance`): Subpage `<h1>` titles on `proof.html` and `limitations.html`.
- **Section Headline (`headline-section`)** (Regular `400`, `clamp(1.35rem, 2.3vw, 2.05rem)`, `1.25` line-height, `0.14em` tracking, uppercase): Major section headers paired with right-aligned `.sov-meta` and a drawing crimson baseline rule; closing eclipse chapter steps up to `clamp(1.75rem, 3vw, 2.5rem)` at `0.16em` tracking.
- **Title / Sub-Heading (`title`)** (Regular `400`, `15px`–`17px` / `1rem` canonical, `1.25` line-height, `0.10em`–`0.16em` tracking, uppercase): Pillar titles (`13.4px` at `1248px`), discipline sub-headings (`15px`), install/edge headings (`16px`), and proof capture titles (`17px`).
- **Lead Body (`body-lead`)** (Regular `400`, `15.5px` / `0.96875rem`, `1.7` line-height, `68ch` max measure, `#bab7b2`): Opening section introductions (`.sov-lede`) directly below section headings.
- **Body (`body`)** (Regular `400`, `15px` / `0.9375rem`, `1.65`–`1.75` line-height, `#e5e5e5` / `#bab7b2`): Standard prose, capability descriptions, proof captions (`14.5px`), and list rules (`14px`).
- **Uppercase Label / Meta (`label`)** (Regular `400`, `11px`–`13px` / `0.78125rem` canonical, `1.2` line-height, `0.08em`–`0.20em` tracking, uppercase, `tabular-nums`): Hero triad (`ONE FILE • EVERY MODEL • ZERO HEDGING`), `.sov-meta`, stat labels, table headers, filter buttons, rail headers, and state tags.
- **Monospace Code & Telemetry (`mono`)** (Regular `400`, `11px`–`13px` / `0.78125rem` canonical, `1.72` line-height in code pane, `tabular-nums`): Live 232-line `Lyceum.md` inspector, line numbers (`11.5px`), `curl` commands, BEP20 wallet address (`13px`), channel cells (`11px`), and frame telemetry bars.

### Named Rules
**The Eyebrow Ban Rule.** Never stack uppercase kicker or eyebrow labels above headings; place metadata flush-right on the heading baseline (`.sov-meta`) or directly beneath the hero wordmark as a crimson-dotted triad.

**The Monospace Quarantine Rule.** Confine `JetBrains Mono` strictly to live prompt source lines, CLI commands, wallet addresses, file paths, and tabular indices (`font-variant-numeric: tabular-nums`); never use monospace for marketing headlines or narrative prose.

## Layout

Content below the opening stage sits inside `.shell`, centered at a `1180px` maximum content measure (`--shell-max`) with fluid horizontal gutters (`--shell-gut: clamp(20px, 4.6vw, 58px)`). Sticky subpage headers expand slightly to `1344px` to frame navigation comfortably across wide monitors.

- **Proportional Opening Stage (Desktop `> 820px`):** `index.html` locks its top bar (`aspect-ratio: 1248 / 75`) and opening stage (`aspect-ratio: 1248 / 757`, combined `1248 × 832`) to CSS container inline units (`container-type: inline-size` with `cqi` coordinates). The winged marble statue plate occupies the right `70.51%` above the three-column architectural pillar band (`top: 73.58%`, `height: 26.42%`), blended on its left seam by `mask-image: linear-gradient(to right, transparent 0%, #000 9%)`.
- **Section Rhythm:** Full-bleed vertical chapters alternate `#0b0b0b` and `#0d0c0c` grounds separated by `1px solid #232221`, with `clamp(72px, 8.5vw, 124px)` top and bottom padding. Every section header (`.sov-head`) spans full width above a `1px` rule accented at its left origin by a `64px` crimson lead bar that draws to `112px` when scrolled into view.
- **Structural Grids:**
  - Opening pillar band: `repeat(3, 1fr)` separated by centered `1px` vertical hairlines.
  - 9-Stage Prompt Explorer: `270px minmax(0, 1fr) 256px` (stage rail, `540px`-tall scrollable code/rendered pane, annotation aside).
  - Discipline & install splits: `1.05fr / 0.95fr` and `1fr / 1fr` hairline-bisected two-column grids.
  - Proof summary ledger: `repeat(4, minmax(0, 1fr))` with centered `56%`-height vertical rules.
  - Proof preview browser & archive: `310px / 1fr` on `index.html`; sticky `240px` rail (`top: 96px`) beside a `44px`-gapped capture stack on `proof.html`.
  - Channel ribbon (`limitations.html`): `repeat(16, minmax(0, 1fr))` hairline-divided cells.
- **Responsive Breakpoints:**
  - **Tablet (`≤ 1040px`):** Explorer folds the annotation aside full-width underneath (`220px / 1fr`); proof browser stacks vertically; archive sticky rail hides; 16-cell channel ribbon wraps to `8` columns.
  - **Mobile (`≤ 820px`, tested down to `390px`):** Proportional `cqi` opening stage unwraps cleanly into a vertical flex column (`header` becomes sticky with `8px` blur; hero statue plate shifts to a `310px` top plate with bottom fade mask; `LUMEN` overlaps upward `-34px`; primary CTA spans full width at `46px` height; pillar band stacks into 1 column with horizontal `80%` hairline dividers); explorer stage rail becomes a horizontal scroll strip; two-column splits collapse to `1fr`; stat ledger shifts to `2×2`; channel ribbon wraps to `4×4`; eclipse scrim rotates from horizontal (`90deg`) to vertical (`180deg`).

### Named Rules
**The Plate Provenance Rule.** Ship only sculpted monochrome artwork plates (`docs/assets/plates/hero-statue-plate.png`, `docs/assets/plates/eclipse-horizon-plate.png`) and archived model proof captures (`docs/proofs/`) as raster images; every typographic mark, hairline divider, button, and geometric icon is rendered in semantic HTML, CSS, and inline SVG, with hero plate integrity tracked against `.impeccable/build/state.json`.

## Elevation & Depth

Lumen Sovereign is strictly flat and tonally layered. No surface floats above obsidian on a blurred drop shadow; depth is communicated solely through four calibrated obsidian steps (`#080808` recessed wells → `#0b0b0b` canvas → `#101010` elevated slabs → `#151414` active states), `1px` hairlines (`#191817`, `#232221`, `#353331`), and subtle directional scrims over artwork plates. Sticky navigation bars (`.site-header--static` and mobile `.site-header`) use translucent obsidian (`rgba(10, 10, 10, 0.94)`–`0.96`) with `backdrop-filter: blur(8px)` so scrolling hairlines never collide harshly with navigation text.

**Shadow Vocabulary:**
- **Drop / Ambient Shadows (`none`):** Strictly prohibited across cards, buttons, panels, and toasts.
- **Active Tab Indicator (`inset 0 -2px 0 #a61924`):** The sole `box-shadow` value in the system, anchoring `.view-tab[aria-selected="true"]` inside the explorer bar without shifting layout height.

**Motion Grammar:**
- **Primary Easing (`--ease-sovereign`):** `cubic-bezier(0.16, 1, 0.3, 1)` governs deliberate mechanical settlement—brand star `90deg` hover rotation (`600ms`), section crimson baseline draw from `64px` to `112px` (`700ms`), arrow `+3px` nudge (`240ms`), button press (`200ms`), and toast slide-in (`220ms`).
- **Color & Border Micro-Transitions:** `150ms–200ms ease` for link ink, border highlights, and row fills.
- **Ambient & Scroll Motion:** The header status dot breathes gently via `sovereign-pulse` (`3.6s ease-in-out infinite`, opacity `1` to `0.48`). The lower eclipse horizon plate applies a subtle scroll-linked vertical parallax drift (`±13px` via `translate3d` at `scale(1.04)`).
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` clamps all animation and transition durations to `0.01ms`, disables smooth scroll, and skips the JavaScript scroll-linked eclipse transform.

### Named Rules
**The Zero-Shadow Monolith Rule.** Create hierarchy exclusively through obsidian tonal stepping (`#080808` → `#0b0b0b` → `#101010` → `#151414`) and `1px` hairlines (`#191817`, `#232221`, `#353331`); drop shadows, outer glows, and floating card elevation are prohibited, with only an inset `2px` crimson bottom rule permitted on active view tabs.

**The Sovereign Motion Rule.** Drive architectural transitions with `--ease-sovereign` (`cubic-bezier(0.16, 1, 0.3, 1)`), keep ambient motion quiet (`3.6s` status dot pulse, `±13px` scroll-linked eclipse horizon drift), never hide body content behind opacity-zero scroll gates, and clamp all motion under `prefers-reduced-motion: reduce`.

## Shapes

Form language is architectural, sharp, and rectilinear—evoking engraved stone tablets and technical ledgers rather than soft consumer widgets.

- **Containers & Data Frames (`0px` radius):** Explorer shell, proof browser, manifest table wrapper, archive rail, case plates, wallet card, pull quotes, command boxes, state tags, and toasts all terminate in crisp `90°` corners bounded by `1px solid #232221`.
- **Interactive Rectangular Controls (`2px` radius):** Primary CTAs (`.hero-cta-primary`, `.btn-sovereign`), ghost buttons, explorer copy button, and proof outcome filter chips carry a restrained `2px` micro-chamfer to signal clickability without softening the silhouette.
- **Micro Indicators (`50%` radius):** Reserved exclusively for `4px`–`6px` circular crimson dots (`.status-dot`, `.triad-dot`, `.explorer-sync i`, `.domain-item i`, `.rules-list .rule-dot`).
- **Geometric Vector Vocabulary:** All icons are minimal custom inline SVGs—solid crimson four-point star emblem (`#a61924`), thin-stroke ivory pillar glyphs (four-point star, divided prism, infinity loop at `0.85–1.35` stroke width), and square-capped right arrows (`12px–13px`).

### Named Rules
**The Sharp Rectilinear Rule.** Hold all structural containers, tables, code panes, proof frames, tags, and toasts at crisp `0px` corners; limit `2px` rounding solely to rectangular interactive buttons and filter chips, and `50%` circles solely to `4px`–`6px` indicator dots.

## Components

All interactive elements share a global keyboard focus ring (`outline: 1.5px solid #e86a74; outline-offset: 3px`) and dark-mode selection tint (`rgba(166, 25, 36, 0.45)`).

### Navigation Bar (`.site-header`, `.site-header--static`)
Minimal full-width obsidian top bar anchoring the crimson four-point star, wide-tracked `LUMEN` wordmark, and quiet route links.
- **Shape & Colors:** Full-width `#0a0a0a` bar (`rgba(10, 10, 10, 0.94)` with `backdrop-filter: blur(8px)` on sticky subpages) bounded below by `1px solid #232221`; `74px` height on subpages (`1248 / 75` proportional ratio on desktop `index.html`). Brand star is `#a61924`; wordmark is `Cinzel` `16px` (`0.42em` tracking); links sit in `#9e9b96` / `#9a9691`.
- **States:** Brand star rotates `90deg` on `.brand-mark:hover` (`600ms`). Nav links lift to `#d6d3ce` on hover; active subpage route (`aria-current="page"`) displays `#f2efea` ink over a `1px solid #a61924` bottom border (`padding-bottom: 4px`). Version indicator (`● v5.5`) pulses subtly at `3.6s`.

### Primary & Ghost Buttons (`.btn-sovereign`, `.hero-cta-primary`, `.btn-sovereign--ghost`, `.explorer-copy`)
Carved rectangular controls for primary clipboard actions and secondary utility commands.
- **Primary:** `2px` radius, `min-height: 42px` (`39px` at `1248px` hero scale; `46px` full-width on mobile), `padding: 0 22px`, resting background `#8f171e`, text `#f2efea`, `13.5px` `Inter`, `10px` icon gap.
- **Primary States:** Hover lifts background to `#a61924` and translates `.btn-arrow` `+3px`; `:active` shifts `translateY(1px)`; `.done` clipboard confirmation on hero CTA settles to `#6f141a` with live byte count (`Copied · 9,769 B`); `:focus-visible` shows `1.5px solid #e86a74`.
- **Ghost / Explorer Copy:** Transparent background, `1px solid #353331`, `2px` radius, `#e5e5e5` / `#bab7b2` text. Hover steps `.btn-sovereign--ghost` to `#151414` with `#9a9691` border, and `.explorer-copy` to `rgba(166, 25, 36, 0.14)` tint with `#a61924` border.

### Underlined Action Link (`.link-sovereign`, `.hero-cta-secondary`)
Restrained editorial text action pairing an ivory label, square-capped arrow, and hairline bottom rule.
- **Shape & Colors:** Transparent background, `0px` radius, `padding-bottom: 7px`, `border-bottom: 1px solid #4e4c49`, text `#bab7b2` (`13.5px` `Inter`), `8px` arrow gap.
- **States:** Hover brightens ink to `#f2efea`, lifts bottom rule to `#e5e5e5` / `#bab7b2`, and translates `.btn-arrow` `+3px`.

### Filter Chips & State Tags (`.filter-btn`, `.state-tag`)
Rectilinear classification badges and toggle controls for proof outcomes and hard boundary gates.
- **Filter Chip:** `2px` radius, `padding: 9px 16px`, background `#101010`, border `1px solid #232221`, uppercase `12.5px` `Inter` (`0.08em` tracking) paired with monospace count (`em`, `#9a9691`). Hover shifts border to `#353331` and text to `#f2efea`; pressed (`aria-pressed="true"`) activates `rgba(166, 25, 36, 0.14)` fill, `#a61924` border, `#f2efea` ink, and `#f0b8bd` count.
- **State Tags:** Sharp `0px` corners, `padding: 3px 9px`, uppercase `11px` (`0.12em` tracking). Variants: default/deny (`rgba(166, 25, 36, 0.14)` fill, `rgba(166, 25, 36, 0.45)` border, `#f0b8bd` text), `ok` (`#151414` fill, `#353331` border, `#e5e5e5` text), `cut` (`rgba(166, 25, 36, 0.16)` fill, `rgba(166, 25, 36, 0.45)` border, `#e8a7ad` text), and `part` (`#171614` fill, `#46423d` border, `#d6cfc5` text).

### Monospace Command & Wallet Box (`.cmd-box`, `.page-hero-prompt`, `.wallet-card`)
Recessed obsidian wells housing copyable shell commands, the single-shot test prompt, and the BEP20 compute address.
- **Shape & Colors:** `0px` corners, `#080808` background, `1px solid #232221` border, `padding: 12px 14px`, `12.5px`–`13px` `JetBrains Mono` in `#e5e5e5` / `#f2efea` with horizontal scroll overflow on commands and `word-break: break-all` on wallet hashes. Inline `.cmd-copy` sits flush right on `#151414` with `1px solid #353331`, shifting to `#a61924` border on hover.

### Signature Component: 9-Stage Prompt Explorer (`.explorer`)
Three-pane live source and Markdown inspector synced directly to the 232-line `Lyceum.md` file.
- **Anatomy:** `0px` bordered `#101010` frame (`1px solid #232221`). Top `.explorer-bar` (`#080808`, `padding: 13px 20px`) carries filename, live sync dot, byte count, `Source | Rendered` `.view-switch`, and `.explorer-copy`. Body divides into a `270px` `.stage-rail` (`#0b0b0b`, keyboard arrow/Home/End navigable), a `540px`-tall `.code-pane` / `.md-pane` (`#0c0c0c`), and a `256px` `.stage-note` aside (`#0b0b0b`) displaying the stage title, explanation, stage counter, and line range.
- **States:** Active `.stage-btn[aria-selected="true"]` steps to `#151414` with `#f2efea` text and `#e86a74` index numeral; active `.view-tab[aria-selected="true"]` adds `box-shadow: inset 0 -2px 0 #a61924`; highlighted `.cl.on` lines brighten to `#e2ded8` over `rgba(229, 229, 229, 0.035)` with `#e87780` line numbers, and stage headers `.cl.cl-hd.on` wash in `rgba(166, 25, 36, 0.14)`.

### Signature Component: Proof Browser & Case Plates (`.proof-browser`, `.case-plate`, `.archive-rail`)
Hairline-framed evidence inspection workbench on `index.html` and full-resolution 16-model archive plates on `proof.html`.
- **Anatomy:** `0px` `#101010` frames (`1px solid #232221`) with `#070707` / `#060606` capture wells, monospace telemetry headers (`Frame 01 · 1568 × 603 · jpg`), uppercase `Cinzel` model titles (`17px`), stone-ivory notes, optional crimson-tinted `.case-note` callouts, and underlined full-frame links.
- **States:** Active `.run-row[aria-pressed="true"]` and scroll-synced `.archive-rail a[aria-current="true"]` lift to `#151414` with `#f2efea` ink and `#e86a74` index numerals.

### Signature Component: 16-Channel Run Outcome Ribbon (`.channel-ribbon`)
Horizontal ledger representing all 16 tested models in a single architectural band on `limitations.html`.
- **Anatomy:** `16` equal `0px` cells divided by `1px solid #232221`, `padding: 14px 4px`, `11px` `JetBrains Mono`. Finished channels rest on `#151414` with `#e5e5e5` codes; cut channels (`.channel-cell--cut`) shift to `rgba(166, 25, 36, 0.14)` with `#f0b8bd` codes. Wraps to `8` columns at `≤ 1040px` and `4` columns at `≤ 820px`.

### Toast Notification & Sovereign Footer (`.toast`, `.site-footer`)
- **Toast:** Fixed bottom-right (`24px`), `0px` corners, `#101010` fill, `1px solid rgba(166, 25, 36, 0.45)` border, `padding: 12px 18px`, `13px` `#f2efea` copy, transitioning via `opacity` and `translateY(10px → 0)` over `220ms` (`--ease-sovereign`) inside an `aria-live="polite"` region.
- **Footer:** `#090909` ground bounded above by `1px solid #232221`, bisected at dead center (`left: 50%; top: 0`) by a `24px` crimson four-point star masked onto `#090909`, framing version metadata left and quiet links right.

## Do's and Don'ts

### Do:
- **Do** keep obsidian (`#0b0b0b`) as the dominant ground and build hierarchy through `#080808` / `#101010` / `#151414` tonal steps and `1px solid #232221` hairlines.
- **Do** set primary rectangular CTAs at `#8f171e` resting and `#a61924` on hover with `#f2efea` ink and a `2px` radius, stepping dark-ground crimson text and focus outlines up to `#e86a74`.
- **Do** render display and section headings in regular (`400`) wide-tracked `Cinzel` uppercase (`0.14em`–`0.305em`), body copy in `Inter` (`15px`), and source code, commands, wallets, and indices in `JetBrains Mono` with `tabular-nums`.
- **Do** keep every structural container, table, code pane, proof frame, tag, and toast at `0px` corners with zero drop shadows.
- **Do** keep typography, hairlines, buttons, and geometric icons in pure HTML, CSS, and inline SVG, shipping rasters only for sculpted monochrome plates and archived proof captures.
- **Do** preserve keyboard navigation, `1.5px solid #e86a74` `:focus-visible` outlines, visible-by-default content, and full `prefers-reduced-motion: reduce` support across every interactive pattern.

### Don't:
- **Don't** place uppercase eyebrows or kicker labels above headings; align metadata to the heading baseline (`.sov-meta`) or place the crimson-dotted triad beneath the hero title.
- **Don't** add green or amber hacker-terminal chrome, typing boot prompts, persistent bottom command bars, neon gradients, or blurred drop shadows.
- **Don't** round architectural containers, code panels, proof frames, or state tags beyond `0px`, or exceed `2px` radius on rectangular interactive controls.
- **Don't** use `JetBrains Mono` for marketing headlines, section titles, or narrative body paragraphs.
- **Don't** load external CDN fonts, icon font packages, or heavy client frameworks; keep `docs/` self-hosted and zero-build.
- **Don't** flood large panels or full-bleed sections with solid crimson (`#a61924`) or obscure body text behind `opacity: 0` scroll-reveal gates.
