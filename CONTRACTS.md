# CONTRACTS.md

Shared interfaces that more than one phase produces or consumes. Workers read the
relevant entry before implementing; QA verifies implementations match.

---

## Work live-link fields

**Defined in:** `src/lib/works.ts` (the `Work` type — already added)
**Status:** materialized in code (TypeScript is the source of truth)

```ts
type Work = {
  // ...existing fields
  isLive: boolean;
  /** Public URL to visit the live project, when one exists. */
  liveUrl?: string;
  /** True when liveUrl lands on a login wall (a gated app or admin). */
  liveUrlGated?: boolean;
  // ...
};
```

**Producer:** Phase 1 (data) — sets `liveUrl` / `liveUrlGated` per work entry.
**Consumer:** Phase 2 (UI) — `src/app/works/[slug]/page.tsx` reads both fields to render
the "Visit project" affordance and the "Login required" hint.

**Rules:**
- `liveUrl` is optional. UI must render the link only when it is a non-empty string.
- `liveUrlGated` is optional and only meaningful when `liveUrl` is set. When `true`,
  the UI shows a "Login required" hint next to the link.
- A non-live work (`isLive: false`) has no `liveUrl`.

---

## Work cover crop

**Defined in:** `src/lib/works.ts` (`CoverCrop` and `Work.coverCrop`)
**Status:** materialized in code (TypeScript is the source of truth)

```ts
type CoverCrop = {
  imageWidth: number;  // the cover file's own size, in pixels
  imageHeight: number;
  x: number;           // screenshot rectangle inside the file, below the browser bar
  y: number;
  width: number;
  height: number;
};

type Work = {
  // ...existing fields
  coverImage: string;
  coverCrop?: CoverCrop;
};
```

**Producer:** the works data. Set it on covers exported as a browser window on a padded transparent canvas.
**Consumer:** `src/components/CoverImage.tsx`, used by `ProjectCard` and the Home about teaser. It scales and positions the image so the rectangle fills a frame of a given aspect ratio.

**Rules:**
- Leave `coverCrop` out for full-bleed covers (Gazettes, LegiPro, FarmGrow, RAIA, Veriv Africa). `CoverImage` then uses `object-cover object-top`.
- Measure the rectangle from the image, don't guess it. The current values exclude the 52px browser bar and 12px at the bottom, so the window's rounded corners never show.
- When a cover is re-exported full-bleed, delete its `coverCrop` in the same change.
- The case-study page also shows the cover through `CoverImage` (16:10), so `coverCrop` applies there too. Open Graph images still use the whole `coverImage`.

---

## Process image trim

**Defined in:** `src/lib/works.ts` (`WorkArtifact`, image kind, optional `trim`)
**Status:** materialized in code

```ts
trim?: { x: number; y: number; width: number; height: number };
```

**Producer:** the works data, for process screenshots exported as a mock on a padded transparent canvas.
**Consumer:** `ArtifactBlock` in `src/app/works/[slug]/page.tsx`, which frames only that rectangle via `CoverImage`.

**Rules:**
- The rectangle is the mock's opaque area (alpha above 250), measured with sharp, not guessed. It keeps the browser bar or laptop frame; it only drops the empty canvas and shadow.
- Delete `trim` when the file is re-exported full-bleed.

---

## Contact action payload

**Defined in:** `src/app/contact/actions.ts` (`sendContactEmail`, `ContactActionState`) and `src/lib/contact-schema.ts`
**Status:** materialized in code (TypeScript is the source of truth)

```ts
// Called as a form action (useActionState), so it works without JavaScript.
sendContactEmail(prev: ContactActionState, formData: FormData): Promise<ContactActionState>;

// FormData fields: name, company (may be empty), topic ("contract" | "role" | "other"), email, message

type ContactActionState =
  | { status: 'idle' }
  | { status: 'success' }
  | {
      status: 'error';
      message: string;
      fieldErrors?: Partial<Record<ContactField, string>>; // only when input was invalid
      values?: Partial<Record<ContactField, string>>;      // the submitted values
    };
```

**Producer:** `sendContactEmail`, which validates with `contactSchema` on the server.
**Consumer:** `src/components/ContactForm.tsx`.

**Rules:**
- Field names in the form must match `contactFields`. A new field goes in the schema, `contactFields`, the form and `ContactFormNotification` together.
- `fieldErrors` set means the input was invalid: show it per field, not in the send-failure alert. No `fieldErrors` means the send itself failed.
- Topic labels (`contactTopics`) must describe work the site already offers.
