# Animation system

The site moves, but it never bounces. Every animation should feel like
a UI camera was just turned on the page — not like a website is
performing for you.

## Principles

1. **Subtle**: small distances (8–20px), short durations (0.6–0.9s),
   long ease tails. If a user has to wait for an animation to finish
   to read content, the animation is wrong.
2. **Cinematic**: revealed once on scroll, with `viewport={{ once: true }}`.
   Re-triggering animations on scroll-back feels theme-park.
3. **Intentional**: nothing animates "for fun". Each animated element
   serves a purpose — drawing the eye to the centerpiece, signaling
   liveness, indicating progress, communicating tension.
4. **Never bouncy**: no `type: "spring"` on UI reveals with `bounce > 0`.
   Springs are fine for the metric-tile number tick-up (use stiffness
   60, damping 18, mass 1 — critically damped). Never on positional
   reveals.
5. **Respect reduced motion**: `globals.css` already includes a global
   override that collapses all animation durations to ~0ms when
   `prefers-reduced-motion: reduce`. Don't bypass it with custom
   `<motion>` props.

## Easing

Use this curve everywhere unless you have a reason not to:

```ts
[0.22, 1, 0.36, 1]  // "easeOutExpo" — long tail, gentle landing
```

Exported as `easeOutExpo` from `lib/motion.ts`. Avoid `easeIn` for
reveals (feels lurchy). Linear is fine for infinite loops (flowing
strokes), not for one-shot reveals.

## Variants library

All variants live in `scaffold/lib/motion.ts` and are imported into
section components. Don't duplicate them in section files.

```ts
fadeUp        // opacity 0→1, y 20→0, 0.8s easeOutExpo
fadeUpFast    // opacity 0→1, y 12→0, 0.6s easeOutExpo
fadeIn        // opacity 0→1, 0.8s
wordReveal    // opacity 0→1, y 0.6em→0, blur 6px→0, 0.9s — for hero
stagger       // 0.08s between children
staggerSlow   // 0.12s, 0.1s initial delay
float         // y [0, -8, 0], 6s infinite — for hovering glass cards
viewportOnce  // { once: true, amount: 0.2 }
```

Stagger is the workhorse. A typical section is:

```tsx
<motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewportOnce}>
  <motion.h2 variants={fadeUp}>…</motion.h2>
  <motion.p  variants={fadeUp}>…</motion.p>
  <motion.div variants={fadeUp}>…</motion.div>
</motion.div>
```

## Specific animations

### Hero word-by-word

The H1 is split into spans-per-word, wrapped in `overflow: hidden`
containers, and each word uses the `wordReveal` variant. The two lines
share a single `stagger` parent so words come in sequentially across
both lines. Don't fade letter-by-letter — at desktop sizes it reads
as glitch, not elegance.

### Metric tile tick-up

A spring-driven `useMotionValue` that starts at 0 and animates to the
target when the tile enters the viewport. `useTransform` formats the
value with `toLocaleString`. The tile uses JetBrains Mono with
`font-variant-numeric: tabular-nums` so digits don't shimmy as they
animate.

```ts
const mv = useMotionValue(0);
const spring = useSpring(mv, { stiffness: 60, damping: 18, mass: 1 });
const display = useTransform(spring, v => formatNumber(v, decimals));
```

The spring is critically damped (no overshoot). Numbers should
*settle* into place, not snap.

### Centerpiece edge animation

Edges in the centerpiece SVG use Framer Motion `strokeDashoffset`
animation, not SVG SMIL. SMIL has poor support in some browsers
and breaks the React rendering model. Pattern:

```tsx
<motion.path
  d={d}
  stroke="url(#edge-blue)"
  strokeDasharray="60 240"
  initial={{ strokeDashoffset: 300 }}
  animate={{ strokeDashoffset: 0 }}
  transition={{ duration: 3.6, repeat: Infinity, ease: "linear", delay: -staggerOffset }}
/>
```

The trick is to stagger the `delay` (negative values are allowed and
shift the start point) so edges don't pulse in unison — that would
look mechanical.

### Sparkline draw-on-scroll

A single SVG path with `pathLength` animated 0 → 1 on `whileInView`.
Pair with a gradient fill area below the line that fades in on the
same trigger.

```tsx
<motion.path
  d={d}
  fill="none"
  stroke="url(#sl-stroke)"
  initial={{ pathLength: 0 }}
  whileInView={{ pathLength: 1 }}
  viewport={{ once: true, amount: 0.5 }}
  transition={{ duration: 1.6, ease: easeOutExpo }}
/>
```

### Floating cards

Reserved for cards that overlay the dashboard or sit on the mesh
gradient. Use `float` variant with `animate="float"`. Don't apply to
every card or the page will look like it's swaying.

### Hover states

- Buttons: arrow icon translates 2px right (already wired in `Button.tsx`)
- Cards (GlowCard): mouse-tracked radial gradient appears under the
  cursor; border brightens from `rgba(255,255,255,0.06)` to `0.12`
- Nav links: text color shifts from `--ink-secondary` to `--ink-primary`

All hovers are 200ms ease-out.

### "Live" indicators

Status dots (the green dot in "42 agents online", the green dot in the
control plane eyebrow) use the `animate-pulse-dot` keyframe defined in
`tailwind.config.ts`. The "Updated 0.4s ago" counter ticks via a
`setInterval` in `AgentGraph.tsx`. Both communicate the same thing:
this product is alive, real-time, running.

## What not to do

- No fade-out on scroll-up. Once revealed, content stays put.
- No parallax. Looks dated.
- No mouse-following glow on the whole page background. Glow follows
  cursor only inside `GlowCard`.
- No animated SVG noise / grain. Grain is fine; animating it isn't.
- No "scroll-jacking" / scroll-triggered section snap. Native scroll.
- No animated counters that count up "and never stop" — every counter
  has a final value and settles.
