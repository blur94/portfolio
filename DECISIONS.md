# DECISIONS.md

Long-term architectural and product decisions for portfolio.

Only durable decisions belong here. Always record _why_ — not just what.

---

## Active Decisions

### Framework: Next.js App Router

**Date:** 2025-05 (project init)
**Decision:** Use Next.js with the App Router (not Pages Router).
**Reason:** App Router enables React Server Components, layouts, and streaming — better for a content-heavy portfolio. Next.js 16 is in use.
**Implications:** All pages live under `src/app/`. API routes live under `src/app/api/`. No `pages/` directory.

---

### Styling: Tailwind CSS + shadcn/ui

**Date:** 2025-05 (project init)
**Decision:** Tailwind CSS as the utility framework; shadcn/ui for reusable components.
**Reason:** shadcn/ui gives full component ownership (no external package dependency) while Tailwind keeps styling co-located with markup.
**Implications:** shadcn components are copied into `src/components/ui/` and owned by this repo. Do not `npm install` shadcn component packages. Use `npx shadcn add <component>` to add new ones.

---

### Theme: Zinc + Lime (shadcn preset b8QyST2lZC)

**Date:** 2025-05-14
**Decision:** Use shadcn's Zinc base color with Lime primary. Override dark `--background` to `oklch(0 0 0)` (pure black) to match DESIGN.md `bg/page` token.
**Reason:** Lime (`#f2fb7a`) is already the brand accent in the Figma design — making it the shadcn primary unifies the component library and the design system. Zinc provides the modern neutral dark-gray scale. Evaluated in dark mode — the primary experience. Violet was considered and rejected: too close to generic SaaS purple.
**Implications:** All `--primary` usages render in lime. The lime primary IS the DESIGN.md `accent/primary` token — they are the same color, not two separate systems.

---

### Animation: GSAP + Motion (Framer Motion)

**Date:** 2025-05 (project init)
**Decision:** Use both GSAP (via `@gsap/react`) and Motion for animations.
**Reason:** GSAP for complex timeline animations and scroll-triggered sequences; Motion for simpler component-level transitions.
**Implications:** Do not add a third animation library. If a new animation need arises, use one of these two.

---

### Email: Resend

**Date:** 2025-05 (migrated from nodemailer)
**Decision:** Contact form email delivery via Resend SDK.
**Reason:** Resend is simpler to configure for transactional email in serverless (Next.js API routes) than nodemailer. Migrated per git history.
**Implications:** `RESEND_API_KEY` env var required. Email sending logic lives in the `sendContactEmail` server action in `src/app/contact/actions.ts`.

---

### Package Manager: pnpm

**Date:** 2025-05 (project init)
**Decision:** Use pnpm as the package manager.
**Reason:** Faster installs, strict dependency resolution, disk-efficient.
**Implications:** Use `pnpm add` / `pnpm install`. Do not use npm or yarn. `pnpm-lock.yaml` is the lockfile.

---

### Design Source of Truth: DESIGN.md + Figma

**Date:** 2025-05-13
**Decision:** All visual tokens (colors, typography, spacing, radius) are documented in `DESIGN.md`, extracted from the Figma file `Portfolio`.
**Reason:** Single source of truth prevents drift between design and code. AI agents must read `DESIGN.md` before any UI work.
**Implications:** If a design token changes, update `DESIGN.md` first, then the code.

---

### Style Guide: STYLE.md as Daily Reference

**Date:** 2026-05-20
**Decision:** Add `STYLE.md` as a compact style and implementation-pattern reference derived from the current repo.
**Reason:** `DESIGN.md` contains exact Figma tokens, while future implementation work benefits from a shorter guide that captures product feel, stack boundaries, typography roles, color usage, component conventions, and agent workflow.
**Implications:** `DESIGN.md` remains the source of truth for exact visual tokens. `STYLE.md` should summarize, not replace, those decisions and must be updated when durable style guidance changes.

---

### Component Co-location Strategy

**Date:** 2025-05-14
**Decision:** Shared layout components (`Nav`, `Footer`, `CTASection`, `LiveBadge`) live in `src/components/`. Page-specific section components (e.g. `HeroSection`, `TechStacksCard`) also live in `src/components/` — not colocated inside `src/app/` route folders.
**Reason:** All section components are candidates for reuse across pages (e.g. `CTASection` appears on every page). Keeping them in `src/components/` keeps the `app/` directory clean and route-focused.
**Implications:** `src/app/*/page.tsx` files are thin assemblers — they import and compose section components, they don't define them inline.

---

### Typography Split: Display vs. Heading vs. Body

**Date:** 2025-05-14
**Decision:** Three distinct font roles enforced at the CSS base layer:

- `h1` → Instrument Serif italic (`--font-display`) — hero/display moments only
- `h2`, `h3` → Visby CF upright (`--font-heading`) — all UI section headings
- `body` → Inter (`--font-body`) — all running text
- `html` → Visby CF via `font-sans` — shadcn UI components (buttons, labels, inputs)
  **Reason:** Matches DESIGN.md exactly. Instrument Serif loses its impact if used everywhere. Visby CF handles all UI weight.
  **Implications:** Never use `font-display` or Instrument Serif on anything below `h1`. Hero split text (e.g. "Hi there, I'm **Gilead Odo**") is achieved with inline `<em>` + `<strong>` spans, not separate heading levels.

---

### Hero Typography Pattern

**Date:** 2025-05-14
**Decision:** The hero heading split — italic serif for the dim half, bold sans for the name — is implemented as a single `<h1>` containing two `<span>` elements: one with `font-display italic` (Instrument Serif) and one with `font-heading font-bold` (Visby CF). Not two separate elements.
**Reason:** Matches Figma exactly. The two halves are semantically one heading. Keeping them in one `<h1>` preserves correct document outline and GSAP SplitText targeting.
**Implications:** The `split-parent` / `split-char` GSAP classes apply to the `<h1>` wrapper, not the inner spans.

---

### Works Data: Static TypeScript File

**Date:** 2025-05-14
**Decision:** Project/works data (title, slug, description, badge, links, tech stack, images) is stored in a static TypeScript file at `src/lib/works.ts`, not in a CMS or database.
**Reason:** Portfolio content changes infrequently. A static file gives type safety, zero latency, and no external dependency. Adding a CMS later is a straightforward migration.
**Implications:** `src/app/works/[slug]/page.tsx` uses `generateStaticParams` to pre-render all case study pages at build time.

---

### base-ui Button Link Pattern

**Date:** 2025-05-14
**Decision:** When a `<Button>` needs to render as a navigation link (`<Link>` or `<a>`), use `render={<Link href="..." />}` + `nativeButton={false}`. Never use `asChild` with base-ui components.
**Reason:** base-ui's `ButtonPrimitive` warns when `nativeButton={true}` (the default) and a non-`<button>` is passed to `render`. `asChild` forwards as an unknown DOM prop. Setting `nativeButton={false}` silences the warning and opts out of native button semantics intentionally.
**Implications:** All CTA buttons wrapping `<Link>` or `<a>` must include both props. `asChild` is banned on any base-ui component.

---

### shadcn/ui Components Use base-ui (Not Radix UI)

**Date:** 2025-05-14
**Decision:** The shadcn preset `b8QyST2lZC` ships components backed by `@base-ui/react` instead of `@radix-ui/react`. Use the `render` prop pattern to customize trigger elements — not `asChild`.
**Reason:** Discovered when `<SheetTrigger asChild><Button /></SheetTrigger>` caused nested `<button>` hydration errors. base-ui's `asChild` passes a real `<button>` from `DialogTrigger`, which then wraps the `<Button>` (another `<button>`), producing invalid HTML.
**Implications:** Any component that wraps a base-ui trigger (Sheet, Dialog, Popover, etc.) must use `render={<Button ... />}` instead of `asChild`. Children of the trigger become its content, not the element itself.

---

### CTASection: Shared Across All Pages

**Date:** 2025-05-14
**Decision:** The "Have a project in mind?" section is a single shared component used on every page above the footer.
**Reason:** It appears identically on Home, Works, Works > View, and Contact in the Figma designs.
**Implications:** Any copy/button changes need only be made in one place. It lives in `src/components/CTASection.tsx` (added 2026-12-09, with the wording from `/works`). Home and Works use it; the other pages adopt it in later polish phases.

---

### Versioned Portfolio Archives on Subdomains

**Date:** 2026-11-03
**Decision:** Each past portfolio version is frozen on a long-lived `release/vN` branch (tagged `vN`) and served at `vN.gileadodo.com`; `gileadodo.com` serves the current version. Archives are listed in `src/lib/versions.ts` and surfaced via the navbar `VersionSwitcher` dropdown.
**Reason:** Visitors can see the site's progression without separate repos, and old versions keep building from their own branch.
**Implications:** Before a redesign merges, push `release/vN` at the last commit of the outgoing version, attach its subdomain in Vercel as a public deployment (Preview deployments are behind Vercel Authentication), and add an entry to `versions.ts`. Archive branches carry `noindex` + a canonical to `gileadodo.com`. The app build fails without `RESEND_API_KEY`, so every environment that builds an archive needs it.

---

---

### Portfolio Claims Need a Source

**Date:** 2026-11-03
**Decision:** Employer relationships, dates and numbers on the site must come from the owner or be derivable from code. C80 Limited is the primary employer, Prune and DAM NG are shown as work through C80, and Responsible AI Africa is a separate per-feature contract. `Work.engagement` is set only when the relationship is confirmed. The status of each number lives in `docs/content-inventory.md`.
**Reason:** Template and unsupported claims contradicted the owner's CVs and undermine credibility with hiring managers.
**Implications:** Add a metric only with evidence and permission to publish it. Never infer an engagement type for a project.

---

### Stat Counters Render Their Final Value on the Server

**Date:** 2026-11-03
**Decision:** `CountStat` server-renders the final value and resets to 0 on the client only when it is going to animate. It updates the DOM through a ref rather than state.
**Reason:** Crawlers and no-JS visitors saw 0, and reading `matchMedia` during render risked a hydration mismatch.
**Implications:** A stat already in view during hydration briefly shows its final value before counting up. Stats below the fold are not affected.

---

### Writing Stays in the Nav and Out of Search

**Date:** 2026-11-03
**Decision:** Writing stays in the nav and footer at the owner's request. `/writing` remains `noindex` and out of the sitemap while it is a "Coming Soon" page.
**Reason:** The owner wants the section visible, but an empty page shouldn't be indexed.
**Implications:** When the first article ships, add the sitemap entry and remove `noindex`.

---

### Shiki for Case-Study Code

**Date:** 2026-11-03
**Decision:** Case-study code uses the shadcn `code-block` component, with Shiki highlighting on the server through `highlightCode` in `src/lib/highlighter.tsx`. It uses Shiki's JavaScript regex engine.
**Reason:** The owner asked for the shadcn component. Server highlighting keeps Shiki out of the client bundle, and the code is static.
**Implications:** Add a language to the `languages` map before using it. If highlighting fails, the block renders plain lines instead of failing the page. `useHighlightedCode` was not installed because nothing highlights on the client.

---

### Sitemap lastmod Is a Hand-Set Content Date

**Date:** 2026-11-03
**Decision:** Each sitemap URL carries `lastmod` from a date set by hand: `updatedAt` on each work in `src/lib/works.ts`, and `pageUpdatedAt` in `src/app/sitemap.ts` for static pages. Build time and git dates are not used.
**Reason:** Search engines only trust `lastmod` when it changes with real content. A build-time date changes on every deploy and teaches them to ignore it.
**Implications:** Bump a page's date when its content changes, and leave it alone for code or styling changes. New works must set `updatedAt`.

---

### One Site URL

**Date:** 2026-11-03
**Decision:** `siteUrl` and `sharedOpenGraph` in `src/lib/site.ts` are the single source for the canonical origin and shared social metadata. Each page sets its own `openGraph` title, description and URL.
**Reason:** Pages that inherited the root `openGraph` shared as the homepage.
**Implications:** Next.js replaces a parent's `openGraph` object, so a new page must spread `sharedOpenGraph` and set its own values.

---

### Scroll Reveals Use CSS and IntersectionObserver

**Date:** 2026-12-09
**Decision:** Simple scroll reveals (fade and rise, word rise on Visby headings) are CSS transitions toggled by an IntersectionObserver in the `Reveal` and `WordRise` client components. GSAP stays for timelines, sequences and scroll-linked animation. The hidden start state applies only when the pre-paint script in `layout.tsx` has added a `js` class to `<html>`, and `prefers-reduced-motion: reduce` shows everything at once.
**Reason:** A one-off fade does not need GSAP in the client bundle. Gating the hidden state on `html.js` means crawlers and no-JS visitors always see the content, and the hidden state is applied before first paint, so nothing flashes or shifts.
**Implications:** Reveals animate only `opacity` and `transform`, so they cause no layout shift. Do not use `WordRise` on Instrument Serif text, because its mask clips the italic swashes. New entrance effects should use these components before reaching for GSAP.

---

### Cover Crops Live in Work Data

**Date:** 2026-12-09
**Decision:** Covers exported as a browser window on a padded transparent canvas carry an optional `coverCrop` in `src/lib/works.ts`: the image size and the rectangle of the screenshot below the browser bar. `CoverImage` uses it to fill its frame with the screenshot. Full-bleed covers (Gazettes, LegiPro, and the re-exported FarmGrow, RAIA and Veriv Africa) leave it out and use `object-cover`.
**Reason:** About 55% of the padded covers was empty canvas, so the UI looked tiny in cards. Cropping in code avoids re-exporting assets now, and the field can be dropped once covers are re-exported full-bleed.
**Implications:** A new padded cover needs a `coverCrop`. Measure it from the image rather than guessing. See `CONTRACTS.md`.

---

### Case Studies Use Label-Left Sections

**Date:** 2026-12-10
**Decision:** Case-study body sections (`CaseSection` in `src/app/works/[slug]/page.tsx`) sit on a hairline rule with the section number and a Visby `h2` in a left column (sticky on desktop) and the content on the right, instead of grey boxes and centred headings. Process puts its steps below the heading at full width, so screenshots render as large as the container allows. Padded process screenshots carry an optional `trim` (the measured opaque rectangle) on their image artifact, rendered through `CoverImage`.
**Reason:** Adapted from the Eleven Energy solutions page. The ruled two-column rhythm reads as one editorial document, and the 01 / 06 counter gives a long page a sense of position. About 40-60% of each padded mock was transparent canvas.
**Implications:** Use `SectionHeader` for page-level openers and `CaseSection` for the long-form sections of a case study. Image artifacts reserve their aspect ratio and are capped at 88svh tall. Delete an artifact's `trim` when its file is re-exported full-bleed.

---

### CTASection Renders Per Page, Not in the Layout

**Date:** 2026-12-10
**Decision:** Each page renders `CTASection` itself, as the last element before the footer: Home, `/works`, About, Writing and the case-study page. Contact does not, because the CTA links to the contact form on that same page.
**Reason:** The layout cannot leave Contact out without reading the pathname, which would mean a client component or a route group. Per-page instances stay server components and let a page drop or change its CTA.
**Implications:** A new page adds `<CTASection />` at its end. The footer has no top margin, so it sits directly under the CTA.

---

### Nav Condenses Through a Sentinel Observer

**Date:** 2026-12-10
**Decision:** The nav is a bar at the top of the page, as wide as the page container (`--container-max`), so its contents line up with the page content. The capsule is exactly as wide as the content (container width less the 24px / 40px gutters). Once a 24px sentinel at the top of the document leaves the viewport, an IntersectionObserver sets `data-condensed` on the header and the bar turns into a centred glass capsule. The header keeps a fixed height in both states.
**Reason:** An observer fires only when the threshold is crossed, so the nav does no work on each scroll event. A fixed header height means the change never shifts the page.
**Implications:** Capsule styles are `group-data-condensed/nav:` variants in `Nav.tsx`. The active page is marked with a lime dot, and lime appears in the nav only for that state and the CTA.

---

### Horizontal Strips Scroll Natively; Hover Previews Are CSS-Only

**Date:** 2026-12-10
**Decision:** The Home `FilmStrip` is a native `overflow-x: auto` row with scroll snap, not a scroll-linked GSAP drift or an autoplay carousel. Step buttons are an extra for mouse users. They are shown only under `html.js` and from 768px. The `WorksIndex` cover preview is a fixed-size thumbnail inside the row, shown with `pointer-fine:` and `group-hover` / `group-focus-visible` variants, not an element that follows the pointer.
**Reason:** A drift tied to vertical scroll fights the user's own horizontal scroll, and needs a separate reduced-motion and no-JS path. Native scroll already works without JavaScript, with the keyboard (a focused frame scrolls into view) and under reduced motion. A thumbnail in a reserved grid column cannot shift layout or be clipped, and needs no script.
**Implications:** New horizontal galleries should reuse this pattern. Anything that needs JavaScript stays hidden until `html.js` is set. Touch screens get the static version: the index thumbnail always shows and the strip is swiped.

---

### Nav Button Opens the Contact Form in a Dialog

**Date:** 2026-12-10
**Decision:** The nav's lime button is "Get in touch". It is a link to `/contact#contact-form` that, on desktop with JavaScript, opens `ContactDialog` (the same `ContactForm`, `size="dialog"`) instead of navigating. The mobile menu's button and the Contact nav link always go to the Contact page, and on the Contact page the button only scrolls to the inline form.
**Reason:** The old button duplicated the Work link. A dialog lets a visitor write from any page without losing their place, while a long form in a modal is awkward with a phone keyboard.
**Implications:** `ContactForm` uses fixed field ids, so only one copy may be on a page: never render `ContactDialog` on `/contact`. The dialog is loaded with `next/dynamic` on first hover, focus or click, and its portal stays mounted so typed text survives closing.

---

### Contact Form Is a Sentence With Native Fields, Posted as FormData

**Date:** 2026-12-10
**Decision:** The contact form is a Visby sentence with inline native fields (name, optional company, a `<select>` topic, email), then an ordinary labelled message textarea. Each inline field has its own visually hidden `<label>` beside it, not around it. `sendContactEmail` takes `FormData` and the form passes it as `action`, so the form posts to the server action before JavaScript loads. With JavaScript, `onSubmit` validates with Mantine, prevents the default and dispatches the same `FormData` in a transition.
**Reason:** The owner asked how visitors would write their message in a sentence form. The sentence carries only the short facts, and free text stays in a normal box. Native inputs and a native `<select>` keep keyboard, screen-reader and mobile-picker behaviour without a custom listbox. Before this change the form had no `action`, so without JavaScript it sent a GET with the visitor's details in the URL.
**Implications:** New contact fields go in `contactSchema`, `contactFields` and the email template together. Topic options must match work the site already describes. The server returns `fieldErrors` and the submitted `values`, so a page rendered without JavaScript shows the errors and refills the form. The plain stacked form is in git history (`src/components/ContactForm.tsx` at `5f5b376`) if the sentence form has to go.

---

<!-- ═══════════════════════════════════════════════════════════════
     MULTI-AGENT ORG UPGRADE
     Frozen routing rules for the multi-agent org. HR must apply them
     as stated and must not override them without an explicit engineer instruction.
     ═══════════════════════════════════════════════════════════════ -->

## Agent Location Convention

### Org Agents Live Globally; Specialist Agents Live Per-Project

**Date:** 2026-05-22
**Decision:** The four org agents (CEO, HR, Researcher, QA) live at `~/.claude/agents/` (global, available in every project). Specialist agents (e.g. `ui-stylist`) live at `.claude/agents/` (per-project, tuned to this codebase).
**Reason:** Org agents are a pure workflow pattern with no project-specific knowledge — they only read repo memory files (`PLAN.md`, `AGENTS.md`, etc.) that are always project-scoped. Maintaining one copy globally means a single improvement benefits all projects. Specialist agents reference project-specific files (`DESIGN.md`, `STYLE.md`, animation hook names) and must be tuned per codebase.
**Implications:** When starting a new project that uses this multi-agent org, create only the specialist agents in `.claude/agents/`. The CEO → HR → Researcher → QA chain is already available globally. The `AGENTS.md` Agent Registry in each project lists only specialist agents.
**Portability note:** `.claude/agents/` is Claude Code-specific. The **workflow pattern** (CEO → HR → parallel workers → QA) is portable — Copilot (VS Code) and Codex both have subagent/delegation primitives as of mid-2026. Adapting to another tool means mapping the role definitions to that tool's native agent format; the repo memory files (`PLAN.md`, `DECISIONS.md`, etc.) remain the shared state layer unchanged. Do not treat any tool's subagent feature set as a fixed constraint — verify against current docs.

---

## Agent Routing Decisions

### Default Routing Pattern — Parallel Sub-Agents

**Date:** 2026-05-22
**Decision:** Default to parallel sub-agents for all task phases where data shapes are pre-defined before work begins.
**Reason:** Sub-agents are cheaper, simpler, and sufficient when contracts between layers are already known. There is no coordination overhead and each agent can proceed independently.
**Implications:** HR must not escalate to Agent Teams unless the escalation trigger below is explicitly met. Defaulting to Agent Teams when sub-agents would suffice is a routing error.

---

### Escalation Trigger — Agent Teams

**Date:** 2026-05-22
**Decision:** Escalate to Agent Teams when a new API route, its consuming query hook, and its UI component are being defined in the same task and must negotiate a shared TypeScript interface before either layer can proceed.
**Reason:** Sub-agents cannot coordinate contracts peer-to-peer. When no response type exists in the codebase yet, independent workers will produce mismatched interfaces that require rework.
**Implications:** HR detects this condition by checking whether a route response type already exists in the codebase before assigning workers. If the type exists, sub-agents are sufficient. If it does not, Agent Teams are required for the affected phases only — not the entire task.

---

## Superseded Decisions

### Email: Nodemailer (superseded)

**Date:** superseded 2025-05
**Replaced by:** Resend
**Reason for change:** Simpler serverless compatibility, better developer experience.
