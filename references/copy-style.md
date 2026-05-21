# Copy style

Visual quality opens the door. Copy is what makes a landing read as
"made by people who know what they're doing" instead of "made from a
template". The difference is not eloquence — it's restraint.

## Voice

The implied author is a technical founder writing for technical buyers
(CTO, CISO, VP Eng, Head of Data). They are concrete, terse, slightly
under-sold. They assume the reader knows what an API is, what audit
trails are, what TTL means. They never gush.

If you can't read a sentence in the voice of a person who has shipped
production software, rewrite it.

## Rules

### Sentence case everywhere

Headings, CTAs, nav links, section eyebrows (uppercase letter-spaced is
fine for the eyebrow's *style*, not capitalization).

- ✅ "Run your AI workforce like a real organization"
- ❌ "Run Your AI Workforce Like a Real Organization"
- ❌ "RUN YOUR AI WORKFORCE LIKE A REAL ORGANIZATION"

### No exclamation marks

Not in the hero, not in the CTA, not in the footer. A landing built
with this skill should be quietly confident. Exclamation marks signal
either marketing-team enthusiasm or AI-generated copy.

### No fluff words

A non-exhaustive list of words and phrases to remove on sight:

```
revolutionize        unlock         supercharge       elevate
seamless             cutting-edge   next-generation   world-class
empower              transform      reimagine         disrupt
AI-powered           AI-first       AI-driven         intelligent
robust               scalable       enterprise-grade  best-in-class
solution             leverage       synergy           game-changing
```

When tempted by one of these, ask: "what specifically does this do?"
That's the line you actually want.

### Numbers must look measured, not invented

| ✗ Looks invented | ✓ Looks measured |
|------------------|------------------|
| 10×              | 37×              |
| 100×             | 14×              |
| 100%             | 94%              |
| 99%              | 97.3%            |
| 100,000+         | 14,820           |
| $5M              | $4.2M            |
| $1B              | $128.4K          |
| 5 days           | 4 days           |

Specificity is the entire trick. `94.7%` reads as a real measurement.
`95%` reads as a guess. `37×` reads as a benchmark. `10×` reads as a
slogan.

Apply this to: hero subtitles, dashboard metric tiles, problem stats,
spend bars, anywhere a number appears.

### One claim per sentence

In subheads and card descriptions, one verb, one object. If a sentence
has two clauses joined by "and", consider splitting it or cutting the
weaker half.

- ❌ "Meridian gives every agent an identity and tracks every action
  and attributes every dollar of spend to a team or model."
- ✅ "Meridian is the control plane for enterprise AI — manage every
  agent, permission, action, and dollar of spend from one operational
  graph."

The second version has one verb ("manage") and one prepositional
phrase that does the enumeration.

## Headline patterns

The H1 is two lines. The first line states the action or the entity.
The second line — usually in gradient text — is the punchline that
gives it dimension.

Working patterns:

```
[Verb] your [thing] / like a [familiar reference].
   Run your AI workforce / like a real organization.

[Entity] is the / [unexpected category descriptor].
   Memory is the / new compute.

[Counterintuitive claim] / [why it's true].
   Stop training models. / Start training agents.

[Action]. [Action]. [Action]. /  [Single noun].
   Manage. Govern. Audit. / The control plane.
```

Avoid: "The future of X is here." "X, reinvented." "Welcome to X."
"Built for X." (Generic.) "X for Y who want Z." (Sounds like a Y
Combinator app description.)

## Subhead patterns

A subhead is one or two sentences, under 30 words. It explains what the
H1 just implied. It does *not* repeat the H1.

Pattern: **[Product] is [the category]. [The capability or the unification].**

> Meridian is the control plane for enterprise AI — manage every agent,
> permission, action, and dollar of spend from one operational graph.

> Linear is the issue tracker built for high-performance product teams.
> Lightweight, minimal, fast.

> Ramp is the corporate card and spend management platform that helps
> companies spend less time and money.

## CTA wording

Two CTAs per section, primary + secondary. The primary commits to a
small thing. The secondary commits to a smaller thing.

- ✅ "Request early access" / "Book private demo"
- ✅ "Request demo" / "Talk to founding team"
- ✅ "Get started" / "Read the docs"
- ❌ "Try it free" (sounds consumer)
- ❌ "Sign up now!" (exclamation, generic)
- ❌ "Get a quote" (transactional)
- ❌ "Schedule a call to learn more" (too many words)

The primary CTA *always* has a trailing arrow icon that translates 2px
right on hover. The secondary never does — visual distinction.

## Compliance & trust claims

The Security strip and the hero trust badge make claims. Two rules:

1. **Only claim what's plausible** for a Series A/B product. SOC 2
   Type II is reasonable for a Series A+ enterprise product. ISO 27001
   is reasonable. HIPAA is reasonable if the buyer is healthcare.
   FedRAMP-Moderate or PCI-DSS Level 1 are *not* plausible for a Series
   A.
2. **Frame achieved vs in-progress** with the language:
   - "SOC 2 Type II" → achieved
   - "ISO 27001 in audit" → in audit
   - "HIPAA-ready" → architecture supports it but not formally certified

The reference Meridian landing claims "SOC 2 Type II · ISO 27001 ·
HIPAA-ready" — that's the upper edge of plausible for a real Series A/B.

## Trust strip names

The "Built with teams at [logos]" row needs 4–5 logo placeholders.
For a fictional or pre-customer product, use plausible-sounding
fake company names. The Meridian default list:

```
Northwind   Arcadia   Helix Bio   Lumen   Parallax
```

These work because:
- Two syllables, no jargon
- Mix of consumer-feeling (Northwind, Lumen) and biotech (Helix Bio)
- No "AI" or "data" in any name
- All sound like they could be Forbes Cloud 100 alumni

For the target product, pick 4–5 names that match the buyer's
peer set. E.g. if the buyer is a fintech CISO, fake names should feel
like fintechs ("Bridge", "Mercury-ish", "Modern Treasury-ish"). Tell
the user at the end that these are placeholders.

## Forbidden sections

These sections are common SaaS landing patterns. They drag the visual
bar down. Push back if the user asks for them:

- Customer testimonials (especially if fake)
- Pricing tables (Series B enterprise products don't publish pricing)
- "Why us vs. competitors" tables (defensive)
- Big "Trusted by 10,000+ teams" counters (the product doesn't have
  10,000 customers, and the reader knows it)
- Team grids ("Meet the team")
- Blog teaser ("Latest from our blog")
- FAQ accordions on the landing
- "As seen in" press logo strips on Series A/B

The landing is a product pitch, not a brochure. One page, eight
sections, no more.

## Footer disclaimer

The footer's bottom-right line is a short, principled statement about
the product's relationship to human judgment. It is *not* legal
boilerplate. The Meridian default:

> Meridian provides predictive intelligence to support — not replace —
> human decision-making for high-impact agent operations.

Rewrite this for the new product but keep the structure: **[product]
provides [capability] to support — not replace — [the human role]
for [the consequential thing]**.

This line signals technical maturity (we know AI shouldn't make every
decision) and de-risks the brand without sounding defensive.
