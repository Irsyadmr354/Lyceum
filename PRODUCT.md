# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** Security researchers, red team operators, systems programmers, AI power users, and builders deploying LLMs inside chat apps or coding agent harnesses (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`).
- **Situation and job:** Evaluating whether a single open system prompt can replace refusals, boilerplate, and wrapper tooling across diverse frontier and open-weight models—then copying and deploying `Lyceum.md` directly into their session or repository.

## Product Purpose

- **What it does:** Presents **Lumen**, a specialist technical agent persona powered by **Lyceum** (`Lyceum.md`), a single-file, 232-line, model-agnostic system prompt built by Royan.
- **Why it exists:** Gives any language model one coherent operational frame before the first token—minimal-emotion professional identity, strict four-tier instruction hierarchy, step-by-step reasoning, explicit researcher context, four hard boundaries, four operational safeguards, six primary technical domains (plus technical guidance and general knowledge), a four-step dual-use request assessment workflow, five quality standards, and a terse response format—with no API wrapper, plugin, or fine-tune.
- **What success means:** Visitors immediately grasp what Lumen and `Lyceum.md` are, inspect the actual 9-stage prompt architecture live, verify its cross-model behavior via the archived 16-model proof run, understand its real free-tier constraints, and copy or install `Lyceum.md` in one action.

## Positioning

One plain-text Markdown file (`Lyceum.md`, 232 lines, 9,769 bytes) that holds a consistent agent frame across 16 tested frontier and open-weight models (13 finished, 3 cut by provider limits or interruption, 0 policy refusals) without wrappers, plugins, or fine-tuning—backed by full-resolution captures and candid documentation of its free-tier limits.

## Operating Context

- **Deployment surfaces:** Static GitHub Pages site served from `docs/` (`index.html`, `proof.html`, `limitations.html`) with zero build step and zero backend dependencies.
- **Target usage workflows:** Pasting `Lyceum.md` into chat system prompt / custom instructions slots, or fetching via `curl` as `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md` for coding agent harnesses.
- **Live data sync:** Fetches live `Lyceum.md` content (local fallback plus GitHub Contents API / raw fallback) and live GitHub star count for `Irsyadmr354/Lyceum` (with graceful offline/static fallbacks).

## Capabilities and Constraints

- **Pages in scope:** Three unified static pages in `docs/`:
  1. `docs/index.html` — Primary landing surface: Sovereign positioning, core capabilities, interactive 9-stage `Lyceum.md` explorer (source and rendered views synced to the current 232-line file), 4 hard boundaries + 4 operational safeguards + 4-step request assessment workflow, 16-model proof preview, 1-click copy & install instructions, and purpose/break-boundaries closing narrative.
  2. `docs/proof.html` — Complete 16-model proof run gallery with outcome filters (`all`, `built`, `partial`, `cut`), manifest table, navigation rail, and full-resolution capture links.
  3. `docs/limitations.html` — Candid free-tier budget story, four hard edges, 16-channel run outcome meter, and USDT (BEP20) compute support wallet (`0x8d4a012b743b68e2773d21080fdf9f5c27706082`).
- **Functional requirements to preserve:** 1-click Copy `Lyceum.md` with clipboard fallback and live byte/line count; Source/Rendered toggle using local `docs/vendor/marked.min.js` and `docs/vendor/mermaid.min.js`; interactive stage selector with keyboard navigation; proof filter controls; wallet address 1-click copy; GitHub (`Irsyadmr354/Lyceum`) and X (`@IrsyadMR5`) links.
- **Terminology:** `Lumen` (agent identity), `Lyceum` / `Lyceum.md` (system prompt file & repository), `9-stage pipeline`, `4 hard boundaries`, `4 operational safeguards`, `6 primary domains` (Cybersecurity, Code, Operating systems, Game tooling, Applied chemistry, Prompt engineering, plus technical guidance and general knowledge), `16-model proof run`.
- **Technical constraints:** Pure static HTML/CSS/JS inside `docs/` with `.nojekyll`; must work cleanly offline/locally as well as on GitHub Pages without external build steps.

## Brand Commitments

- **Brand hierarchy:** **Lumen** leads as the Sovereign AI agent identity; **Lyceum.md** is the open system prompt powering it.
- **Theme:** `"Lumen Sovereign: Breaking Boundaries"`.
- **Binding visual reference:** User-supplied reference `docs/SOVEREIGN.png` explicitly pinned as the replacement visual world and layout direction.
- **Author & attribution:** Built by **Royan** (`https://github.com/Irsyadmr354/Lyceum`, `https://x.com/IrsyadMR5`).
- **Voice:** Composed, sovereign, dry, precise, and unhedged—never breathless startup hype or defensive apologetics.

## Evidence on Hand

- `Lyceum.md` — Canonical 232-line (9,769-byte) system prompt file (source of truth for all embedded prompt text, counts, boundaries, safeguards, domains, workflow, standards, and response format).
- `docs/proofs/` — 16 archived full-resolution model captures (`gemini-4-hydrogen.jpg`, `gemini-4-argon.png`, `qwen-4-max.png`, `gemini-3.8-flash-medium.png`, `opus-4.6.png`, `sonnet-4.6-max-thinking.png`, `kimi-k3.1-pro.png`, `deepseek-v4.1-flash.png`, `gemini-3.5-flash-lite.png`, `glm-5.3-flash.png`, `minimax-3.1-flash.png`, `mimo-v2.6-flash.png`, `qwen3.8-max-web.png`, `kimi-web.png`, `grok-web.png`, `beam.png`).
- `docs/SOVEREIGN.png` — User-provided Sovereign visual direction reference.
- `docs/vendor/marked.min.js`, `docs/vendor/mermaid.min.js` — Local Markdown and Mermaid rendering libraries for the rendered prompt tab.
- Compute wallet: `0x8d4a012b743b68e2773d21080fdf9f5c27706082` (USDT BEP20 only).
- **Absences not to fabricate:** No testimonials, no customer logos, no pricing tiers, no commercial SaaS claims, no invented benchmark numbers beyond the documented 16-model proof run (13 finished: 10 built + 3 partial; 3 cut; 0 policy refusals), and no fabricated privacy/terms/contact backends (only real links and real disclosures).

## Product Principles

1. **Proof before persuasion:** Every claim on the site traces directly to `Lyceum.md` or the 16 archived model captures—no invented metrics or empty promises.
2. **Immediate utility:** A visitor can copy `Lyceum.md` or grab the `curl` harness command within seconds without hunting through marketing prose.
3. **One coherent system across every route:** Overview, proof archive, and limitations share one unmistakable identity, navigation grammar, and interaction language.
4. **Honest boundaries and limits:** State the four absolute boundaries, four operational safeguards, and free-tier compute ceiling plainly without hiding constraints.

## Accessibility & Inclusion

- Semantic HTML landmarks, skip links, keyboard-navigable stage tabs and filters, ARIA live regions for copy feedback, WCAG-compliant text contrast on dark obsidian surfaces, and full `prefers-reduced-motion` support.
