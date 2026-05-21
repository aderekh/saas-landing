# saas-landing

A Claude Code skill for building production-grade one-page SaaS landing
sites in a single opinionated dark-electric style — Next.js 14 +
TypeScript + Tailwind + Framer Motion + Lucide. The visual bar is set
by late-seed / Series B Silicon Valley product sites (Stripe, Linear,
Ramp, Vercel Enterprise, Retool, Notion Enterprise).

The skill is opinionated on purpose: one section template, one design
system, one animation grammar, one set of copy rules. The result reads
as "shipped", not as "generated".

## What the skill produces

A complete Next.js project with:

- Sticky glass nav that frosts on scroll
- Hero with word-by-word headline reveal and ambient mesh-gradient background
- Live "control plane" dashboard centerpiece with metric tiles and an
  animated SVG visualization
- Three credible problem stats
- Asymmetric bento grid with inline visualizations and a sparkline
- Deep-dive split layout with a syntax-highlighted policy / config card
- Three-step "how it works" with a shimmering connector
- Compliance strip, mesh-gradient final CTA, minimal footer
- Mobile-first responsive, `prefers-reduced-motion` honored, `next build`
  clean

The reference implementation in [`scaffold/`](./scaffold) is the Meridian
landing — a fictional enterprise AI workforce control plane. It is a
real Next.js project that compiles, runs, and ships.

## Install

### Option A — drop in the `.skill` file

1. Download [`dist/saas-landing.skill`](./dist/saas-landing.skill)
2. In Claude Code, install it however your version surfaces skills —
   usually by placing it under `~/.claude/skills/` (global) or
   `<project>/.claude/skills/` (project-local). Some versions of the
   skill plugin can also drag-and-drop install.

### Option B — clone and copy

```bash
git clone https://github.com/aderekh/saas-landing.git
cd saas-landing

# global
cp -r . ~/.claude/skills/saas-landing/

# or project-local
mkdir -p /path/to/project/.claude/skills/
cp -r . /path/to/project/.claude/skills/saas-landing/
```

You only need `SKILL.md`, `references/`, and `scaffold/` — the `dist/`
folder and this README aren't read by Claude.

## Use it

Once installed, just describe the product. Examples that trigger the
skill:

- "Build a landing for **Quartz**, a security posture management tool
  for cloud-native infra. Buyer is CISO."
- "Make me a one-pager for an observability product called **Arctan**.
  Same style as Linear."
- "Scaffold the homepage for **Stem**, an agent orchestration platform."

The skill will:

1. Capture positioning (product name, buyer, the four things it
   unifies, the three pain points)
2. Clone the scaffold
3. Rewrite the section content for the new product
4. Pick a centerpiece visualization recipe and redesign the SVG graph
   to match the product
5. Run `next build` and report

Decisions Claude made that weren't in your brief (fake customer names,
compliance choices, the centerpiece concept) get listed at the end so
you can correct what doesn't fit.

## What's in the skill

```
.
├── SKILL.md                     # main entry — workflow, section template, anti-patterns
├── references/
│   ├── design-system.md         # palette, type, surfaces, gradients
│   ├── animation-system.md      # motion variants, principles, reduced-motion
│   ├── centerpiece-recipes.md   # 8 patterns for the hero visualization
│   └── copy-style.md            # voice, numbers, headlines, CTA wording
├── scaffold/                    # the reference Meridian project (compiles clean)
└── dist/
    └── saas-landing.skill       # packaged distribution
```

## Static export for object buckets

The scaffold builds to a normal Next.js server output by default. To
deploy as static files to S3 / GCS / R2 / CloudFront, uncomment the
three lines in [`scaffold/next.config.mjs`](./scaffold/next.config.mjs):

```js
output: "export",
trailingSlash: true,
images: { unoptimized: true },
```

Then `npm run build` produces a `out/` directory you can sync to a
bucket.

## License

MIT. The fictional "Meridian" product, copy, and visual assets are
released with the skill for use as reference.

## Credits

Built with Claude using the
[`skill-creator`](https://github.com/anthropics/skills) workflow.
