---
name: saas-landing
description: Build a production-grade one-page SaaS landing site in the Meridian dark-electric style — Next 14 App Router + TypeScript + Tailwind + Framer Motion + Lucide, with the visual quality bar of late-seed / Series B Silicon Valley startups (Stripe, Linear, Ramp, Vercel Enterprise, Retool, Notion Enterprise). Use this skill whenever the user wants to build a landing page, marketing site, one-pager, hero page, startup site, product site, or "site for [product]" — including when they ask for it "in the style of" Linear, Stripe, Vercel, Ramp, or Palantir; when they describe a developer tool, infra product, AI platform, or B2B SaaS that needs a credible web presence; or when they say things like "make me a landing", "build the marketing site", "I need a one-page site", "scaffold a hero", or "design a SaaS homepage". Bake in the section template, design system, animation system, and copy rules so the output feels shipped — not generated.
---

# saas-landing

A skill for building a single dark-themed, animated one-page landing site that
looks like it was made by a real product design team at a late-seed startup.

The skill is opinionated: one section template, one design system, one
animation grammar, one set of copy rules. Constraints are the feature — they
remove the dozens of decisions that would otherwise drift the output toward
generic SaaS template territory.

A working reference implementation lives in `scaffold/`. It is the Meridian
landing — a real, compiling Next.js project that the skill clones and
customizes for the new product. Use it as the visual ground truth: when
something is unclear, look at how Meridian solves it and follow the same
pattern.

## When this skill applies

- "Build a landing page for [product]"
- "Make a one-pager / hero page / marketing site"
- "Scaffold a SaaS homepage"
- "I want a landing in the style of Linear / Stripe / Vercel / Ramp / Palantir"
- "Design the website for our AI / dev tool / infra startup"

If the user wants a multi-page marketing site, a blog, a docs site, or a
dashboard app, this skill is the wrong tool. It does one thing: a single
dense, animated, dark-themed landing page.

## Workflow

Follow these steps in order. Don't ask the user clarifying questions before
starting — read what they said, make reasonable decisions, note them at the
end.

### 1. Gather positioning

Before writing any code, capture from the user's request (or invent
plausibly if missing):

1. **Product name** and one-sentence positioning (e.g. "Meridian — control
   plane for enterprise AI workforce")
2. **Buyer persona** (e.g. CTO / CISO / VP Eng / Head of Data)
3. **Core promise** — the four things the product unifies, manages, or
   replaces (these become the bento grid and the deep-dive section)
4. **Pain it solves** — three specific symptoms (become the Problem stats)
5. **The centerpiece visualization** — what one diagram, dashboard, or graph
   most viscerally communicates the product. See
   `references/centerpiece-recipes.md` for patterns.

If the user gave a vague brief, expand it inline using these slots. Write
your assumptions into the project's README at the end so the user can
correct what doesn't fit.

### 2. Clone the scaffold

The scaffold is a complete, building Next.js project. Copy it into the
target directory:

```bash
cp -r .claude/skills/saas-landing/scaffold/. <target-dir>/
cd <target-dir>
```

(Or use Read/Write on each file individually if `cp` isn't available in the
session.)

Do NOT regenerate the design system, animation library, or UI primitives
from scratch. They are the part of the project that gives it the visual
bar — copy them verbatim. The files that should stay byte-identical:

- `tailwind.config.ts`
- `app/globals.css`
- `lib/cn.ts`
- `lib/motion.ts`
- All of `components/ui/*` (Button, Badge, Container, Eyebrow, GlowCard,
  HexLogo, MetricTile, SectionHeader)
- `next.config.mjs`, `postcss.config.mjs`, `tsconfig.json`, `package.json`,
  `.eslintrc.json`, `.gitignore`

The files that get rewritten per product:

- `app/layout.tsx` — title, description, metadataBase
- `app/page.tsx` — section composition (usually stays the same)
- `components/sections/Hero.tsx` — headline, subhead, trust strip names
- `components/sections/Dashboard.tsx` — the centerpiece card
- `components/graph/AgentGraph.tsx` → rename + redesign to match the
  product's centerpiece (see step 4)
- `components/sections/Problem.tsx` — three stats with credible numbers
- `components/sections/Bento.tsx` — card titles, descriptions, inline visualizations
- `components/sections/Policy.tsx` — deep-dive split + code/policy snippet
- `components/sections/HowItWorks.tsx` — three steps
- `components/sections/Security.tsx` — compliance pills relevant to the buyer
- `components/sections/FinalCTA.tsx` — wording
- `components/sections/Footer.tsx` — disclaimer line

### 3. Section template

Compose the page in this exact order. Each section has a job and earns its
place by doing it. If a section doesn't fit the product, cut it — don't pad.

1. **NavBar** — sticky, glass-on-scroll, hex logo + product name, 4–5
   nav links, ghost "Sign in" + filled "Book demo" CTA. Mobile: full-screen
   sheet.
2. **Hero** — trust badge pill (compliance/security claim), 2-line
   headline with word-by-word fade-up reveal on mount, single subhead under
   80 words, two CTAs (primary + secondary), trust strip with 4–5
   plausible customer names (use credible-sounding fakes if no real
   logos: "Northwind", "Arcadia", "Helix Bio", "Lumen", "Parallax").
   Background: ambient radial gradients + faint grid.
3. **Centerpiece dashboard** — the single most important visual. A glass
   card with a gradient border containing: status eyebrow, 4 metric tiles
   with tick-up animation, and an animated SVG visualization in the body.
   For Meridian this is the agent graph. See
   `references/centerpiece-recipes.md` for alternatives.
4. **Problem** — eyebrow "The problem", H2 stating the systemic failure,
   three large numeric stats (37×, $4.2M, 68% — see "Copy rules" for what
   credible looks like) with one-line descriptions.
5. **Bento grid** — eyebrow "Platform", H2 stating the unifying claim,
   asymmetric 12-column grid with one wide card (the headline feature with
   inline visualization), one narrow card, three medium cards, and four
   small icon cards.
6. **Deep dive (policy / config)** — eyebrow "Deep dive", H2 stating the
   discipline the product enforces. Split layout: three bulleted concepts
   on the left, a terminal-styled code/config card on the right with
   manual syntax highlighting. The code must look real and product-specific
   (YAML, TypeScript, JSON, or Bash — pick what fits).
7. **How it works** — eyebrow, three steps in one bordered container with
   dividers and a shimmering connecting line. Each step has a colored
   number (01 blue / 02 purple / 03 cyan), label, and one-line description.
8. **Security strip** — six compliance/security pills (SOC 2, ISO 27001,
   HIPAA, GDPR, EU AI Act, SSO/SCIM — swap the irrelevant ones).
9. **Final CTA** — large card with mesh-gradient background (blue
   top-left, purple bottom-right). H2 demanding action, sub-headline,
   two CTAs.
10. **Footer** — 4 columns (Product, Security, Company, Legal), social
    icons (X, LinkedIn, GitHub), © line, disclaimer about AI/intelligence
    supporting human decisions.

### 4. The centerpiece visualization

This is the hardest piece and the one that most distinguishes a great
landing from a generic one. Treat it as a real piece of product design:
pure SVG, viewBox 0 0 800 320, animated with Framer Motion, with a live
"Updated Xs ago" indicator.

Read `references/centerpiece-recipes.md` and pick the recipe that fits the
product. If none fit, invent one — but follow the same shape:

- A clear flow direction (left→right or center→outward)
- Nodes with labels (use JetBrains Mono for technical labels — agent
  names, IDs, file paths)
- Edges with animated gradient strokes (Framer Motion path animation,
  not CSS)
- One node in an "escalation" / "anomaly" / "alert" state (amber, with
  a pulsing ring) to make the diagram feel like it has tension
- A legend at the bottom + the live timestamp

### 5. Copy rules

Read `references/copy-style.md`. The rules in short:

- Sentence case for every heading and CTA. Never Title Case. Never SHOUTY
  CAPS — except small letter-spaced eyebrow labels.
- No exclamation marks. No "Welcome!". No "🚀 emojis". No "AI-powered" or
  "next-generation". No "revolutionize", "unlock", "supercharge".
- Numbers must look credible. 37× not 10×. $4.2M not $5M. 68% not 99%.
  Odd numbers and decimals signal "we measured this", round numbers
  signal "we made this up".
- No fake testimonials, no fake customer quotes, no pricing table, no
  team bios, no blog teaser.

### 6. Design system

Read `references/design-system.md` for full tokens. The headline rules:

- Background base `#0A0E1A`, elevated `#0F1626`
- Accents: blue `#3B82F6`, cyan `#22D3EE`, purple `#8B5CF6`, amber `#F59E0B`,
  green `#22C55E`
- Type: Inter for everything, JetBrains Mono for numerics + technical IDs
- Font weights: 400 and 500 only. Never 600/700 — looks heavy.
- Surfaces: `rgba(255,255,255,0.02)` with 0.5px hairline border
- No heavy drop shadows. Use radial gradients for depth instead.

### 7. Animation system

Read `references/animation-system.md`. Headline rules:

- Subtle, cinematic, never bouncy
- Every section reveals on viewport entry (`whileInView` with `once: true`)
- Hero headline reveals word by word
- Metric numbers tick up via `useMotionValue` + `useSpring` + `useTransform`
- SVG paths draw on scroll using `pathLength`
- Honor `prefers-reduced-motion` — already wired in `globals.css`

### 8. Quality bar (before declaring done)

```bash
cd <target-dir>
npm install
npm run build   # must compile with zero errors and zero warnings
npm run lint    # must pass
```

If the user wants static export for a bucket, add to `next.config.mjs`:

```js
output: "export",
trailingSlash: true,
images: { unoptimized: true },
```

…and run `npm run build` to produce `out/`.

Sanity-check on three widths if you have a way to: 375px (no horizontal
scroll, hero readable), 768px, 1440px.

### 9. Report at the end

Tell the user:

1. The file tree (top-level)
2. Decisions you made that weren't in their brief (font fallbacks,
   compliance choices, the centerpiece concept, fake customer names)
3. How to run: `npm install && npm run dev` for development;
   `npm run build` for production
4. Anything stubbed that needs review (logo SVGs, real compliance claims,
   nav anchor targets, `metadataBase` URL, demo CTA links)

## Anti-patterns to refuse

The visual bar comes from saying no. Push back on these even if asked:

- **Carousels of testimonials** — fake testimonials are the single most
  generic SaaS-template tell. Refuse.
- **Stock illustrations** — no isometric office workers, no 3D pastel
  shapes, no abstract "tech" blobs.
- **Pricing tables on a landing** — late-seed enterprise products
  don't publish pricing on the homepage. Don't add one.
- **"Why us" comparison tables** — they read as defensive. Cut them.
- **Animated counters of "10,000+ happy customers"** — the user doesn't
  have 10,000 customers, and the reader knows it.
- **Heavy gradients on body text** — gradient text only on the H1's
  second line (the punchline), nowhere else.
- **Light/colorful theme** — the user picked the dark electric look. Don't
  drift toward Stripe-white unless they explicitly ask to switch.

## Reference files

- `references/design-system.md` — palette, typography, surfaces,
  gradients, spacing
- `references/animation-system.md` — motion variants, principles,
  reduced-motion strategy
- `references/centerpiece-recipes.md` — patterns for the centerpiece
  visualization across different product categories
- `references/copy-style.md` — voice, numbers, headlines, CTA wording,
  forbidden phrases

## Scaffold

`scaffold/` is the complete Meridian project. Treat the source as the
visual ground truth. When in doubt about how a section should look,
animate, or compose, read the corresponding file in `scaffold/components/`
and follow the same pattern.
