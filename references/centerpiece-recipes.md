# Centerpiece recipes

The centerpiece is the single visualization in the dashboard section
that most viscerally communicates what the product does. It is the
highest-leverage piece of the page — get it right and the rest of the
landing carries itself. Get it wrong and no amount of polish on the
surrounding sections fixes it.

A centerpiece earns its place by being:

- **Diagrammatic, not photographic.** Pure SVG, schematic, the kind of
  thing a senior PM would draw on a whiteboard.
- **Animated, but not entertainment.** Movement should communicate
  flow / liveness / throughput, not perform tricks.
- **Tense.** One element should be in an "off-nominal" state — an
  anomaly, an escalation, a pending approval. Tension = stakes.
- **Specific.** Labels are real-looking technical strings
  (`invoice-agent`, `netsuite:write`, `vpc-prod-eu`), not "Service A" /
  "Module 2".

The reference implementation in `scaffold/components/graph/AgentGraph.tsx`
is the canonical example. When you adapt it for a new product, change
the *content*, keep the *structure*: tiered SVG, animated gradient
edges, one amber escalation node, legend + live timestamp.

## Recipe selection

Pick the recipe that fits the product's pitch. The product almost
always falls into one of these categories:

| Product category               | Recipe              |
|--------------------------------|---------------------|
| Agent control plane            | Identity → entity graph (Meridian) |
| Observability / monitoring     | Service topology with alert |
| Workflow / orchestration       | DAG with running step |
| Spend / cost intelligence      | Stream with budget breach |
| Dev infra (CI / deploy)        | Pipeline with held stage |
| Data infra / ETL               | Lineage graph with lag |
| Security posture / SIEM        | Attack-path graph |
| Compliance / GRC               | Control matrix grid |

---

## Recipe 1 — Identity → entity graph (the Meridian default)

Four tiers laid out left → right:

- **Root** (organization identity) — large circle with radial glow,
  blue, single node at far left
- **Tier 2** (departments / teams / namespaces) — medium circles,
  one per color (purple / cyan / amber), 3–4 nodes
- **Tier 3** (the operational units — agents / services / workflows)
  — small circles with monospaced labels, 5–7 nodes
- **Tier 4** (external dependencies / tools / data sources) — small
  squares (not circles, to differentiate), grey or amber, 4–5 nodes

Edges curve as cubic béziers. One node in Tier 3 is in an "escalation"
state — amber fill, pulsing ring (Framer Motion repeating `scale: [1, 1.9, 1]`
with `opacity: [0.9, 0, 0.9]`), and the edge to its Tier 4 dependency is
dashed.

Use this when the product is about **governance, control, attribution
across a hierarchy** — IAM, agent platforms, secrets management, FinOps.

## Recipe 2 — Service topology with alert

Six to nine services laid out in a loose force-directed grid. Each
service is a small card (rounded rect with name + tiny health bar).
Edges are weighted by request volume — thicker stroke = more traffic.

One service is in a `WARN` or `CRIT` state with an amber/red pulse
and a small "p99 +84ms" badge. A floating glass tooltip annotates
one edge with `12.4K req/s · 0.02% err`.

Use this for **observability, APM, service mesh, network monitoring**
products.

## Recipe 3 — DAG with running step

A directed acyclic graph laid out left → right with clear "stages".
Each stage is a small node with a status icon (✓ done, ◐ running,
○ queued, ✕ failed). One stage has an animated dashed outline
(`strokeDashoffset` loop) — that's the currently-running step. A
running progress bar under it counts: `2.4s elapsed`.

Use this for **workflow engines, CI/CD, orchestration, data
pipelines, task runners**.

## Recipe 4 — Stream with budget breach

A horizontal stream of events (small dots, JetBrains Mono labels)
flowing left → right at a constant rate, with a colored sparkline
above showing aggregate cost trajectory. A horizontal dashed line
marks the budget cap. The sparkline crosses the line in the visible
window and lights up amber where it does, with a small annotation:
`projected: $3,847 / $3,600 cap`.

Use this for **spend management, FinOps, usage-based billing
intelligence, cost anomaly detection**.

## Recipe 5 — Pipeline with held stage

Six to eight stages connected linearly with arrowheads. Stages 1–4 are
green (passed), stage 5 is amber with a held icon (the "pending
approval" stage), stages 6–8 are dim grey. Below: an approval card
with two reviewer avatars and a "Awaiting Eng-Lead · 4m" timer.

Use this for **deployment platforms, release engineering, change
management, policy gates**.

## Recipe 6 — Lineage graph with lag

A tree of datasets / tables flowing top → bottom (or left → right).
Each dataset shows a freshness timestamp. Most are green
(`fresh · 2m ago`), one downstream node is amber
(`stale · 47m`), and the upstream cause is highlighted with a thicker
border. A small "Root cause: `events_raw` ingest lag" annotation
hangs off the side.

Use this for **data infra, ETL, lineage, data quality, warehouse
observability** products.

## Recipe 7 — Attack-path graph

A graph from "external entry" on the left to "crown-jewel asset" on the
right, with intermediate hops (workloads, IAM roles, secrets). Each
hop has a risk score chip (`risk 7.2`). One path is highlighted in
amber — the actual exploitable chain — with the other paths dimmed
to grey. A "blast radius: 14 services" annotation hangs off the
crown-jewel node.

Use this for **CSPM, attack-path analysis, SIEM/XDR, cloud security
posture** products.

## Recipe 8 — Control matrix grid

A 5×8-ish grid where rows are controls (SOC 2 CC6.1, ISO A.12.4, etc.)
and columns are systems / services. Cells are colored: green (covered),
amber (partial), red (gap). The amber cells have a tiny clock icon —
"reviewed 14d ago". Hover state reveals which evidence was used.

Use this for **GRC, compliance automation, audit prep**.

---

## Building any centerpiece — the checklist

Whatever recipe you pick, the centerpiece must have:

- [ ] `viewBox="0 0 800 320"` (or close), scales fluidly on mobile
- [ ] `role="img"` and a meaningful `aria-label`
- [ ] A `<defs>` block with at least 4 linear gradients for edge tones
  (`edge-blue`, `edge-purple`, `edge-cyan`, `edge-amber`)
- [ ] At least one radial gradient used as a glow (root node halo,
  escalation halo)
- [ ] Animated edges using Framer Motion `strokeDashoffset`, staggered
  with negative delays so they pulse out of sync
- [ ] Exactly one "tense" element in amber with a pulsing ring
- [ ] A legend below the SVG with 3–4 entries
- [ ] A live "Updated Xs ago" counter that ticks every 400ms via
  `setInterval`
- [ ] Monospaced labels (JetBrains Mono) for any technical identifier
- [ ] Mixed shapes — circles for "entities", squares for "external
  systems", to give the diagram typology

## What to avoid

- **Generic flowcharts with rectangles labeled "Process".** If your
  centerpiece could appear in a slide deck with no changes, it's not
  specific enough.
- **3D / isometric renders.** Too marketing, breaks the technical tone.
- **Lottie animations of waveforms.** Decorative, signals "we have
  nothing to show".
- **Screenshots of real product UI.** This skill is for pre-launch /
  early-stage marketing. Real screenshots either don't exist yet or
  show too much.
- **Multiple centerpieces.** One. The dashboard section has one
  centerpiece. The bento can have small inline visualizations, but
  the dashboard centerpiece is singular.
