# Design system

The design system is not negotiable. These tokens give the site its
specific visual signature. If the result starts to drift toward "looks
like every other SaaS landing", the cause is almost always a token that
got nudged — a heavier weight, a brighter accent, a thicker border.

## Palette

CSS variables are defined in `scaffold/app/globals.css`. Tailwind tokens
in `scaffold/tailwind.config.ts`. Reference both verbatim.

```
--bg-base:         #0A0E1A   /* near-black navy, page background */
--bg-elevated:     #0F1626   /* card / panel base */
                   rgba(255,255,255,0.02)   /* surface overlay */
                   rgba(255,255,255,0.06)   /* hairline border */
                   rgba(255,255,255,0.12)   /* hover / strong border */

--ink-primary:     #F5F7FB   /* body copy on dark */
--ink-secondary:   #A6B0C6   /* secondary text */
--ink-tertiary:    #7C8AA8   /* labels, captions, eyebrows */

--brand-blue:      #3B82F6   /* primary accent, identity */
--brand-cyan:      #22D3EE   /* secondary, "operate" step */
--brand-purple:    #8B5CF6   /* secondary, "govern" step */
--brand-amber:     #F59E0B   /* escalation, warning, anomaly */
--brand-green:     #22C55E   /* success, live, ok status */
```

**Use the accents sparingly.** A landing built with this skill should
read as "predominantly grayscale on near-black, with electric accents
where the eye needs to be drawn." Color is currency — spend it on
the centerpiece, the H1's second line, status dots, and one or two
chart elements. Not on every card.

## Typography

- **Inter** (variable) for all UI and prose. Loaded via `next/font/google`
  in `app/layout.tsx`. Variable: `--font-inter`.
- **JetBrains Mono** for numbers in metric tiles, technical IDs, agent
  names, file paths, code blocks. Variable: `--font-jetbrains`.

Sizes and weights:

| Element        | Size (desktop)  | Size (mobile)  | Weight | Tracking  |
|----------------|-----------------|----------------|--------|-----------|
| H1             | 64px            | 40px           | 500    | -0.035em  |
| H2             | 36px            | 28px           | 500    | -0.025em  |
| H3             | 22–24px         | 20px           | 500    | -0.02em   |
| Body           | 16px            | 15px           | 400    | 0         |
| Eyebrow label  | 11px            | 11px           | 500    | 0.15em uppercase |
| Code / mono    | 12–13px         | 12px           | 400    | 0         |

**Weights**: 400 and 500 only. Never 600 or 700. On a dark background
those weights look heavy and dated. Inter at 500 white-on-near-black
reads roughly like 600 on light.

**Case**: sentence case for headings and CTAs. The only uppercase text
is the eyebrow label with `letter-spacing: 0.15em`. Never `text-transform:
uppercase` on a heading.

## Surfaces

```
.surface           — bg rgba(255,255,255,0.02), 0.5px border
.surface-elevated  — gradient overlay 0.035→0.015, 0.5px border
.glass             — bg rgba(15,22,38,0.55), backdrop-blur(20px), 0.5px border
.hairline          — 0.5px border rgba(255,255,255,0.06)
```

Border radius:
- Cards: 16px (`rounded-card`)
- Pills, buttons, badges: 999px (`rounded-full` / `rounded-pill`)
- Inputs, small chips: 8–10px

**No drop shadows on cards.** Cards float by being a hair lighter than
the background, not by casting shadow. The only "shadow" used is a
single inset glow on the primary CTA. Depth comes from radial
gradients placed inside cards (see Bento headline card, Final CTA).

## Gradients

Three approved two-ramp gradients, used sparingly:

```
blue → purple:    linear-gradient(135deg, #3B82F6, #8B5CF6)
cyan → blue:      linear-gradient(120deg, #22D3EE, #3B82F6)
purple → pink:    linear-gradient(135deg, #8B5CF6, #EC4899)
```

Mesh gradients (for the Hero ambient background and Final CTA):

```
radial-gradient(ellipse 60% 80% at 8% 10%,  rgba(59,130,246,0.35), transparent 55%),
radial-gradient(ellipse 60% 80% at 92% 100%, rgba(139,92,246,0.40), transparent 55%),
radial-gradient(ellipse 80% 60% at 50% 50%, rgba(34,211,238,0.08), transparent 70%)
```

Gradient text is reserved for the H1's second line and nothing else.
The `.gradient-text-blue` class in `globals.css` is a soft white→muted
ramp; `.gradient-text-accent` is the full blue→cyan→purple — use the
soft ramp for headlines, save the colorful one for the logo mark only.

## Grid + spacing

- Page container max width 1200px, padding 24px (mobile) / 32px (desktop)
- Section vertical padding: `py-24 md:py-32` (large narrative sections),
  `py-12 md:py-16` (strips like Security)
- Bento grid: 12 columns on desktop, with cards spanning 3/4/5/7
- Hairline dividers between cards: 0.5px white at 6% opacity

## Iconography

Lucide icons throughout. Sizes:
- 12–14px inside metric chips, badges
- 14–16px inside card headers, nav items
- 18–20px reserved for the centerpiece and feature cards

Wrap card-header icons in a 28×28px rounded square with a hairline border
and `rgba(255,255,255,0.03)` background — that container is what makes
icons feel like an intentional UI element instead of a free-floating
glyph.

## Hex logo

Each product gets a hex mark, not a wordmark. The hex is drawn in SVG
with the `blue → cyan → purple` linear gradient as the stroke, a faint
inner hexagon, and a small filled dot in the center. See
`scaffold/components/ui/HexLogo.tsx`. To rebrand:

1. Keep the hex geometry (it's a recognizable system)
2. Adjust the gradient stops only if the product has a strong existing
   palette (e.g. warm-amber product → swap to amber→pink ramp)
3. Don't replace with a letterform mark unless the user asks
