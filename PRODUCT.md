# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS (already established across `wireframes/*.html` +
`wireframes/_frame.css`, 15 files) — no framework, no build step.
Inferred from strong existing evidence, not asked: the repository
already has a consistent, working pattern for 4 screens and their
states.

## Users

**Primary:** a family or mid-scale winery without an in-house
international sales department. They arrive already ready to start a
conversation with an export partner (not browsing casually). Main
job: reach a real export deal through a vetted partner, without
building their own sales process from scratch. (`personas.md`,
PRIMARY; `research/notes/jtbd.md`, Main job)

**Secondary — Importer-researcher:** a distributor/importer who
self-serves the catalog to narrow a list of wineries by region,
variety, and certificates before making contact. (`personas.md`,
SECONDARY "Імпортер-дослідник каталогу"; job R1)

**Secondary — Importer from a trade fair:** met a winery in person
(e.g. ProWein) and comes to the site afterward only to confirm scale
and legitimacy online before continuing talks. (`personas.md`,
SECONDARY "Імпортер із виставки"; job R3)

## Product Purpose

VH Selection is an international consulting and marketing company
that promotes boutique wineries and mid-scale wine producers on the
world market: open access to promising wine markets, connect
producers directly with vetted importers, support export growth
start to finish. (`CLAUDE.md`, «Опис продукту»)

## Positioning

A curated concierge match — a named person (a curator) personally
vets and introduces both sides and stays with the deal — combined
with publicly disclosed, concrete vetting criteria (named thresholds,
not a vague "trusted/curated" claim and not a hidden "proprietary"
protocol). `research.md`'s own competitor survey found the strongest
direct competitor (Winexport Management) already runs the same
concierge pattern but keeps its selection protocol undisclosed;
disclosing real criteria is the one claim a neighboring competitor in
this exact niche could not currently copy truthfully.
(`research.md`, ПАТЕРНИ; БЕНЧМАРК; ВИСНОВОК 1)

## Operating Context

Four screens, documented in `sitemap.md`/`flows.md`: Головний (entry,
shows Main-job trust content), Список виноробень (self-serve catalog
with filters, Secondary persona only), Картка виноробні (contextual,
reached only from the catalog), Контактна форма (the one action
screen — starts the concierge process). The site's own responsibility
ends at a received application; the curator then continues the deal
personally, outside the site (`flows.md`, "Чесна межа").

## Capabilities and Constraints

- No account or login anywhere on the site — deliberately rejected;
  an account gate is the one pattern research found that actively
  signals the opposite of what a concierge model promises.
  (`sitemap.md`, «Під питанням»; `personas.md`, PRIMARY, «Тригери
  довіри»)
- No public pricing and no algorithmic/score-based trust mechanism —
  both explicitly avoided; the market convention here is a risk-
  condition framing instead of a price. (`research.md`, МАРКЕТИНГ;
  БЕНЧМАРК, «Що не спрацює»)
- Interface language is English first (`research.md`, ВИСНОВОК 6);
  all analysis/registry files (`sitemap.md`, `flows.md`, `personas.md`,
  `voice.md`, this file) stay Ukrainian as course working material —
  not shipped product text.
- No multi-language switcher at this stage, no blog/insights section
  — both evaluated and explicitly deferred, not forgotten.
  (`research.md`, ВИСНОВОК 6, розділ БЛОГ)
- Catalog is a secondary, parallel path, not the primary one — the
  Primary persona never uses it; it exists for the two Secondary
  personas only. (`sitemap.md`, розділ «Екрани»)

## Brand Commitments

Name: VH Selection (also referenced as V&H Selection). Voice: formal
"you," no jokes, no exclamation marks or emoji, short single-action
sentences, concrete numbers/criteria over prestige adjectives — fully
specified in `voice.md` (Принципи, Словник, Заборонене, Мікрокопі).
These are binding; `/impeccable`'s visual decisions do not reopen
them.

## Evidence on Hand

- No confirmed real numeric trust data (applications/month, acceptance
  rate, wineries represented) — `research.md`, ВИСНОВОК 2 states this
  explicitly. Current wireframes show these as honest `[?]` placeholders,
  never invented numbers.
- No real named-testimonial has been collected yet (neither from a
  winery nor an importer, per `research.md`, ВИСНОВОК 7); the quotes
  currently in the wireframes are explicitly labeled as wireframe
  examples in the format a real ВІДГУК record would take, not real
  research text.
- Catalog winery/wine records (Tenuta Conti Rosso, etc.) are
  placeholder example data, not real partners.
- Full inventory of every interface string, with its source and
  whether it is product text, external/reference data, or user-entered
  data, is `microcopy.md`.

## Product Principles

1. **Disclose the criteria, don't just claim trust.** The strongest
   direct competitor hides its vetting protocol as "proprietary"; VH
   Selection's advantage is showing the actual named thresholds.
   (`research.md`, ВИСНОВОК 1)
2. **A person runs the process, not a platform.** No account gate, no
   algorithmic score — a named curator reads messages and replies
   personally. (`research.md`, ПАТЕРНИ; `personas.md`, PRIMARY)
3. **Concrete and numeric beats prestige language.** Every claim of
   quality pairs with a criterion, a threshold, or a number — never a
   bare adjective like "exclusive" or "curated." (`voice.md`, Принцип 1)
4. **The catalog serves the researcher, not the Primary persona.**
   Winery-side content never assumes self-service browsing; it assumes
   someone already ready to talk. (`sitemap.md`, «Екрани»)
5. **Honest about what isn't real yet.** Unconfirmed numbers and
   testimonials are marked as placeholders in the wireframe stage, not
   invented as if final. (`research.md`, ВИСНОВОК 2, ВИСНОВОК 7)

## Accessibility & Inclusion

No product-specific requirement established yet in research.
