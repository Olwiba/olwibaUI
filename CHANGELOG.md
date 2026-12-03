# Changelog
























































## 0.2.74

### Added

- Filter bar now suggests values for typed conditions.

### Fixed

- Fixed TypeScript type errors so the package passes type checking again.

## 0.2.73

No user-facing changes.

## 0.2.72

No user-facing changes.

## 0.2.71

### Added

- Cohesive section layouts for marketing blocks, giving marketing pages a consistent structure across sections.
- Markdown twins of docs site pages and an `llms.txt` index, so AI agents can read the documentation directly.

## 0.2.70

### Fixed

- Home page isometric previews now render correctly in light mode.
- Home page tiles now follow the active theme.

## 0.2.69

### Added

- Schema-driven filtering for `DataTable` and `FilterBar`: define filters from a schema instead of configuring each one by hand.

## 0.2.68

### Fixed

- Pricing: the highlighted card now renders with a solid background.
- Pricing: the featured section now keeps the same vertical spacing rhythm as the surrounding sections.

## 0.2.67

No user-facing changes.

## 0.2.66

No user-facing changes.

## 0.2.65

No user-facing changes.

## 0.2.64

No user-facing changes.

## 0.2.63

### Changed

- Skip declarations in watch mode

### Fixed

- Key error page links

## 0.2.62

No user-facing changes.

## 0.2.61

### Fixed

- Improve shared quality and accessibility (#1)

## 0.2.60

### Added

- `IdentityAvatar` component, which exposes the account menu's avatar so you can use it on its own anywhere in your app.

## 0.2.59

### Added

- MaxRows and completeRows for fluid AppGrids

## 0.2.58

No user-facing changes.

## 0.2.57

### Fixed

- Constrain banner media

## 0.2.56

### Added

- GridFiller completes a short last row

### Fixed

- Every page opens at the top, back included

## 0.2.55

### Fixed

- Reveal on the first pixel, then settle into a plain block

## 0.2.54

### Added

- Fluid AppGrid columns with a minimum card width
- Default the docs to lime

## 0.2.53

### Added

- Logo, footnote, digest list and light/dark templates

### Changed

- Use CN's header switches

### Fixed

- Require @olwiba/cn 0.1.65
- Docs nav, brand default and a shadowed CN

## 0.2.52

### Fixed

- Accept unknown router failures

## 0.2.51

### Added

- Add resilient demos and download layouts
- Add facets and rich results
- Standardize scroll roots and link intent

### Fixed

- Preserve content before hydration

## 0.2.50

No user-facing changes.

## 0.2.49

### Changed

- Style(pricing): remove featured card spacer
- Style(design): FINDING-004 — raise featured plan content
- Style(design): FINDING-003 — style pricing tier labels
- Revert "style(design): FINDING-003 — style pricing tier labels"
- Style(design): FINDING-003 — style pricing tier labels
- Style(design): FINDING-002 — add featured pricing layout

### Fixed

- Remove false hover affordances
- Correct focus targets and consent actions

## 0.2.48

### Added

- Let section titles render as h1

## 0.2.47

### Added

- Add check-email, email-verified and cookie consent blocks

## 0.2.46

### Added

- Paint header and app footer with bg-app-chrome

## 0.2.45

### Fixed

- Halve its height on a phone

## 0.2.44

### Added

- Optional sticky header that hides on scroll down

## 0.2.43

### Fixed

- Amber for a partial outage, red only for a total one

## 0.2.42

### Added

- Support timed percentage offers

### Changed

- @olwiba/cn 0.1.61 for the alert-dialog variant prop

### Fixed

- Red confirm button had black text

## 0.2.41

### Fixed

- Measure savings against the dearest cadence, not the default

## 0.2.40

### Added

- Drop the outer card, put the accordion in the panel

## 0.2.39

### Fixed

- Seed from a constant so hydration matches in light mode

## 0.2.38

### Changed

- Pin @olwiba/cn 0.1.56 for the shared toast system
- Delegate to the toast system in @olwiba/cn
- Gate dev and build on dx dep-check

## 0.2.37

### Fixed

- `DataTable`: the bordered box around the table now carries `bg-card` rather than no background at all. A box with no background of its own inherits whatever is behind it, which looks correct on a plain page and stops being correct the moment there is an ambient backdrop — on an app shell the aura showed straight through the rows, and the table read as floating over the page instead of sitting on it. Reported on an admin users screen. Every other surface at this level is already opaque; this one was transparent only because nothing had said otherwise, not because anything wanted it to be. Consumers who were relying on the transparency can override it through `className` on the wrapper as before

### Changed

- The docs site's light theme is off pure white. It was `oklch(1 0 0)`, the same polarising white the products moved away from after an accessibility pass — that work went into `@olwiba/cn`'s preset, so anything importing the preset picked up the off-white for free, but this site predates it and carries its own hand-rolled neutral block, so it never received any of it. Products that read well sat beside docs that glared. The neutrals now match the preset exactly: an off-white page, raised surfaces a step above it, and the muted and line steps re-tuned to sit against the new base rather than against white. The brand tint comes with them, gated on relative colour syntax so an older browser keeps the plain off-white. The override is scoped `:root:not(.dark)` and not `:root`, because `.dark` is a class and `:root` a pseudo-class and the two carry the same specificity — a plain `:root` block imported later wins on source order and repaints dark mode with the light values, which presents as the override being ignored in light and applied in dark. Values are copied rather than imported: importing the preset alongside the fumadocs presets these sites already pull in is the better answer and needs a build to verify, so it is a separate change. This is the documentation site only and nothing here ships in the package
- Ecosystem packages: `@olwiba/cn` 0.1.52 → 0.1.54, `@olwiba/docs` 0.1.52 → 0.1.53, `@olwiba/dx` 0.0.34 → 0.0.35. All three are `devDependencies` here, so nothing in this range reaches a consumer's install

## 0.2.36

### Added

- `AuthSection`: a `fieldErrors` prop, keyed by the input's `name`, rendered beneath the field it belongs to instead of in the single summary line under the form. The form had one error slot and servers do not report validation that way — better-auth returns zod failures as one combined string naming every field at once, so submitting an empty sign-up form put `[body.email] Invalid email address; [body.password] Too small: expected string to have >=1 characters` on screen, in red, under the whole form. That leaks internal request paths, states the constraint in schema terms rather than in anything the person did, and describes two problems in one sentence while leaving both inputs looking untouched. Each message now sets `aria-invalid` on its input and is referenced by `aria-describedby`, so the pairing is available to a screen reader and not only to someone who can see which paragraph sits under which box. Keys for fields the current mode does not render are ignored, so a caller can hand over everything the server complained about without first working out which fields are on screen. `error` is unchanged and the two can be set together — the summary says something is wrong, the field says which
- `parseAuthFieldErrors`, exported, which splits that combined string into `{ fieldErrors, rest }`. The format belongs to better-auth rather than to any one application, so every consumer would otherwise write the same regex. It accepts both prefixes the server has been seen to emit (`[body.email]` and `[email]`), keeps the first message when a field appears twice — in practice the more specific of the two, the type failure ahead of the length failure — and rewrites the few zod phrasings that actually reach a sign-in form into an instruction addressed to a person. Text it does not recognise comes back in `rest` rather than being discarded, so an unfamiliar message still reaches the reader instead of being swallowed by a parser that had no case for it; pass `rest` to `error` and the summary carries what the fields cannot
- `AuthFieldErrors`, the type of that prop, exported alongside it

### Changed

- Ecosystem packages: `@olwiba/cn` 0.1.51 → 0.1.52. It is a `devDependency` here, so nothing in this range reaches a consumer's install

## 0.2.35

### Fixed

- `AuthSection`: the "Forgot password?" link no longer carries an underline. It is positioned in the password field's own header row, on the same line as the `Password` label and right-aligned above the input, so the underline landed a few pixels above the input's top border and read as a second horizontal rule rather than as emphasis. An underline earns its place in prose, where a link has to be told apart from the sentence around it; in a row of form furniture there is nothing to tell it apart from. The hover colour change carries the affordance instead, and it now transitions rather than snapping. Consumers passing `renderLink` supply their own markup and are unaffected — only the default `className` changed

### Changed

- Ecosystem packages: `@olwiba/cn` 0.1.49 → 0.1.51, `@olwiba/docs` 0.1.51 → 0.1.52, `@olwiba/dx` 0.0.33 → 0.0.34. All three are `devDependencies` here, so nothing in this range reaches a consumer's install

## 0.2.34

No user-facing changes.

## 0.2.33

No user-facing changes.

## 0.2.32

### Changed

- Show the version pill beside the credit line
- Document VITE_GA_MEASUREMENT_ID

## 0.2.31

### Changed

- The documentation site's footer states which version it documents. It carried a link reading `changelog.md` — a filename, which tells a reader where the file lives and nothing about which release the page in front of them describes, so the only way to know whether a prop on screen exists in the copy you installed was to open the changelog and work backwards. It is now a pill carrying the package's own `version`, pointing at the same changelog. The version arrives as a named import from `package.json` so the bundler takes that one key rather than inlining the whole manifest into the page
- `SiteFooter` passes `DocsFooter` a `versions` array instead of `changelogUrl`. Both live in `site/`, which is this repository's own documentation site and not published API — no component, type or export in `@olwiba/ui` changes in this release
- Ecosystem packages: `@olwiba/cn` 0.1.40 → 0.1.41, `@olwiba/docs` 0.1.46 → 0.1.47. Both are `devDependencies` here, so nothing in this range reaches a consumer's install

## 0.2.30

### Docs

- Every marketing page has a props table. Thirteen of them — `ContactSection`, `CtaSection`, `FaqSection`, `FeaturesSection`, `Footer`, `HeroSection`, `Navbar`, `NewsletterSection`, `PostList`, `PricingSection`, `StatsSection`, `TeamSection` and `TestimonialsSection` — showed a preview and then stopped, which tells a reader what the component looks like and nothing about how to change it, so the only way to find a prop was to read the demo and hope it used the one you needed. The props were read from each component's source rather than inferred from its demo, so the defaults written down are the real ones
- `ErrorPage`'s page said in prose that it takes no props. It takes seven, and one of them matters more than the omission: the default `backAction` is `{ label: 'Go back' }` carrying neither an `href` nor an `onClick`, so a bare `<ErrorPage />` renders a button that does nothing — the page a visitor reaches when they are already lost, offering them a control that goes nowhere. That is documented now, alongside the `statusCode`, `title` and `description` props that make the same screen serve a 403 or a 500
- `PostList`'s props are an `<APIReference>` rather than a hand-rolled markdown table. The same information in the form the rest of the docs use, and one a checker can read rather than only a human

### Added

- `bun run env:check` (`dx env-check`) compares this repository's `.env` against `.env.example`, so a renamed or stale key is reported rather than silently falling back to a default. Repository tooling, not shipped API
- `bun run docs:check` (`dx docs-check`), which runs dx's documentation check over this repository's docs. Also repository tooling

### Changed

- Ecosystem packages: `@olwiba/cn` 0.1.39 → 0.1.40, `@olwiba/docs` 0.1.45 → 0.1.46, `@olwiba/dx` 0.0.24 → 0.0.28 — the dx bump is what supplies `env-check` and `docs-check`. All three are `devDependencies` here, so nothing in this range reaches a consumer's install

## 0.2.29

### Fixed

- `AuthSection`: `forgotPasswordHref` no longer defaults to `'#'`, so omitting it omits the "Forgot password" link rather than rendering one that goes nowhere. This is the same flaw 0.2.28 fixed in `signUpHref`, and the worse half of it: a sign-in form that advertises password recovery to a product that never wired a reset flow sends the one user who cannot get in to the page they are already on. A consumer that never set the prop loses a dead control; one that sets it sees no change

## 0.2.28

### Fixed

- `AuthSection`: `signUpHref` no longer defaults to `'#'`, so omitting it omits the "Create an account" link rather than rendering one that goes nowhere. Passing `undefined` could not remove it either — a default parameter reapplies on `undefined`, so the only way to not have the link was to have it point somewhere — which left a product whose accounts are granted rather than self-served advertising a sign-up page it does not run. A consumer that never set the prop loses a dead control on its sign-in form; one that sets it sees no change

### Docs

- Sandbox entries removed for `auth-split-block`, `dashboard-overview-block`, `dashboard-shell-block`, `marketing-hero-block` and `application-sidebar-block`. Each shipped copyable example code importing a component with no source that this package does not export, so the snippet a reader copied could not compile anywhere. No page referenced them, so they rendered nowhere and existed only to advertise an API that was never built. They were registered twice — in `site/lib/sandboxes.ts` and again in `ComponentPreview`'s own lazy-import map — and both registrations are gone. Their demos composed real primitives, `AuthSection`, `AppShell` and `HeroSection`, so nothing is lost; if the blocks are built, the entries come back with example code that works
- The `overlay` and `underlay` demos take `DemoControls` and `useUsageCode` from `@olwiba/docs` instead of `~/components/ComponentPreview`. The alias is this repository's, so those two demos were the last docs files that could not resolve their imports once installed elsewhere — they were waiting on the docs release that extracted the generic helpers. `ComponentPreview` now re-exports them from `@olwiba/docs` for demos that still import through it, and its local copies go, along with the duplicate `site/lib/usage-code-store.ts`
- `bun scripts/check-docs-exports.ts` passes. It was added in 0.2.26 and has failed on these two problems since; the docs this package publishes are now verified usable from an installed copy rather than only asserted to be

## 0.2.27

### Fixed

- `site/lib/sandboxes.ts` ships. It was missing from `files`, so the published tarball omitted the sandbox registry — the file that says which demo each `<Sandbox id>` in the MDX resolves to — and a consumer's docs build died on ENOENT inside its container the first time it ran against an installed copy. Nothing caught it here because `node_modules/@olwiba/ui` is a symlink to this whole repository in the workspace: the path resolves locally whether or not it was ever published, so every check that could have failed ran against a link rather than a tarball. 0.2.26 published the docs; this is the one path it published them without

### Changed

- `bun scripts/check-docs-exports.ts` asserts that every shipped path is both listed in `files` and present on disk, from a single `shippedPaths` list — `content`, `site/demos`, `site/lib/sandboxes.ts` — written down as the contract it is rather than inlined in the loop that happened to need it. The existence half is new: `files` can name a path that does not exist and npm packs that without complaint, which turns a rename here into an ENOENT in someone else's build. The script already checked that the docs' own imports survive installation; it now also checks that what they import gets sent
- Ecosystem packages: `@olwiba/dx` 0.0.23 → 0.0.24, which raises its optional `puppeteer-core` peer to `>=25.9.0` and `sharp` to `>=0.35.0`. Dev-only here — dx is a `devDependency` used by `tsup.config.ts`, `vite.config.ts` and `scripts/`, so nothing in this range reaches a consumer's install

## 0.2.26

### Added

- `EmailLinkFallback` is exported from `@olwiba/ui/email`. It already rendered inside every `ActionEmail`, but only there — a product that built its own message out of `EmailLayout` and put its own button in it had to reimplement the copyable URL or ship a button-only email. Some clients strip buttons, rewrite them, or flatten them to text, and when the button was the only way to act, the message becomes useless. `ActionEmail` still includes it by default; `showLinkFallback={false}` suppresses it
- Documentation pages for the four email blocks — `ActionEmail`, `NoticeEmail`, `EmailLayout` and `EmailLinkFallback` — each with a preview of the message it produces. Emails cannot be previewed the way other blocks are: `EmailLayout` renders `<html>`, `<head>` and `<body>`, so mounting one into the sandbox's root nests a document inside a `div`, which the server tolerates and hydration does not. The pages render the examples to HTML instead and display that in a sandboxed iframe with `allow-scripts` withheld, which is also the more honest preview — what you see is the markup a mail client receives, not a React tree approximating it
- `bun run email:generate` (`scripts/generate-email-previews.ts`) renders those examples in Node at build time and writes `site/demos/email-previews.generated.ts`; `web:dev` and `web:build` run it first. Rendering server-side is a size decision: `@react-email/render` statically imports `prettier/standalone` and its HTML plugin, so rendering in the browser would pull several hundred kilobytes of formatter into a documentation page to draw a static email. Here prettier runs once and never ships
- The package publishes its own documentation. `content/`, `site/demos/` and `docs-manifest.json` are in `files`, and `./content/*`, `./demos/*` and `./docs-manifest.json` are exported subpaths, so another site can render these docs from the installed package instead of vendoring a copy that drifts. The manifest lists every page, demo and sandbox id, so a consumer can enumerate what it received without walking the tarball
- `bun scripts/check-docs-exports.ts` checks that what ships is usable once installed, and writes the manifest as it goes. Publishing docs is not publishing a library: the MDX and demos were written for this repository's own site, where `~/` resolves and every helper is a file away, and none of that holds elsewhere. The failure is quiet — a demo importing a path the consumer does not have simply never renders inside its lazy boundary. It fails the build when `files` or `exports` omits a docs path, when a demo imports through `~/`, when a relative import escapes `site/demos` or resolves to nothing, or when MDX references a sandbox id the registry does not define

### Changed

- `demo-brand.tsx` and `marketing-demo-data.tsx` moved from `site/lib/` into `site/demos/`, and the demos that use them import them as siblings rather than through `~/lib/`. The alias is this repository's, so every demo that used one was a file that could not run in the package that now ships it
- Ecosystem packages: `@olwiba/cn` 0.1.35 → 0.1.39, `@olwiba/docs` 0.1.40 → 0.1.45
- CI moved off actions running on the deprecated Node 20 runtime: `actions/checkout` v4 → v7, `actions/setup-node` v4 → v5

### Fixed

- `EmailLinkFallback` ignored `brandColor`. It passed the prop straight to CN's `EmailLink`, which does not accept one at the version this package pins, so the fallback URL rendered in the default link colour while the button above it carried the brand — the one part of the message a client is most likely to fall back to was the one part that did not look like the sender. The colour is applied through `style` now, which is what CN does with that prop anyway and what wins over its default, so the result is identical without tying this file to a CN release

## 0.2.25

### Added

- `DataTable.pagination`: hands paging to the caller, for a table whose rows the client does not hold all of. With it set, `data` is treated as the current page rather than the whole set — the client row model is switched off, because running it over a single page would paginate that page again — and the footer reports and drives the caller's `pageIndex` through `onPageChange`. `pageCount` is optional: a cursor-paginated source often cannot say how many pages exist, so the footer falls back to `hasNext`/`hasPrevious` and shows the page number without a total. Omitting `pagination` changes nothing, so a table handed every row keeps paginating locally — the common case, which should not require implementing paging first
- `Chart.stacked`: stacks series instead of overlaying them, for `area` and `bar` only — a stacked line is a shape people misread as absolute values. Off by default, because stacking answers a different question, what the total splits into, and flipping an existing comparison to it would change what that chart claims. Stacked areas also raise their fill opacity from `0.12` to `0.35`: overlaid areas must stay translucent so the ones behind show through, but stacked bands never overlap and at `0.12` they are too faint to tell apart
- `Chart.xTickFormatter`: formats x-axis ticks. Separate from `valueFormatter`, which formats the measured value — an axis of ISO dates wants shortening without changing what the tooltip reports
- `Chart.yDomain`: fixes the y-axis range. Recharts scales to the data by default, which for a percentage series makes a 98–100% band fill the plot and read as volatility

### Changed

- `notify()`: duration follows the variant when the caller has not given one. Errors get 10s and warnings 8s, because a failure has to be read — it is often the only account of what went wrong, and a message that vanishes first is barely better than none. Any toast carrying an `action` or `secondaryAction` gets 8s whatever its variant: it has to be read and then decided on, and a button that disappears mid-reach is worse than no button, because the reader knows they missed something. An explicit `duration` still wins, and a plain confirmation resolves to `undefined` rather than a number, so a product that set its own `Toaster` default keeps it instead of being silently overridden
- `Footer`: `status.label` is a `ReactNode`, not a `string`. A real status pill often carries per-service detail in a tooltip, and the string type forced the consumer that needed it through an `as unknown as string` cast — the type was wrong, not the caller. A plain string still works and remains the common case

### Fixed

- `@olwiba/dx` moved from `dependencies` to `devDependencies`. It is used here only by `tsup.config.ts`, `vite.config.ts` and `scripts/`, none of which ships, so declaring it at runtime installed a dev-only package into the tree of every product that depends on `@olwiba/ui` and never references it. It also took the choice of dx version away from those consumers, who inherited it through this package rather than declaring it. No `src` imports changed, because there were none to change

### Docs

- The home page's isometric plane is visible on a phone. Nothing was hiding it: the desktop transform pushes it 180px right at 1.6x scale, so on a 375px viewport almost all of it sat off-screen, and the page's 256px edge gradients covered what was left. Below 640px it pulls back to centre at 1.05x, and the gradients narrow with the viewport instead of swallowing it

## 0.2.24

### Added

- Improve composition defaults
- Allow avatar fallback

## 0.2.23

### Added

- `AppShell.breadcrumbs`: where the current route sits in the app, rendered as a muted trail in the header bar. A crumb is either a bare string or `{ label, href }`; give it an `href` and it renders through `renderLink`, so the trail navigates with the consumer's router rather than a hardcoded `<a>`. The final crumb is where you already are, so it stays inert and carries `aria-current="page"` even when handed an href. `AppShellBreadcrumb` is exported
- `AppFooter`, plus an `AppShell.footer` slot that renders it after the page outlet. Signed-in chrome had no footer, and every product that wanted one would have built its own. It belongs to the shell rather than to a page pattern: in a page pattern every route re-declares it, and a height-filling route ends up fighting it for the remaining space. `AppFooter` owns geometry only — a quiet utility row with `start` and `end` slots — so live status, version strings and links stay with the product. Public marketing pages still use the full `Footer`
- `AppPageHero.surface`: `'card'` (default, unchanged) or `'plain'`, which draws the address as type alone with no panel, border or glow. On a page already made of surfaces — a composer, a feed island, a row of quick actions — a carded header competes with the regions it is meant to introduce and pushes the one that acts further down the page

### Changed

- `AppShell`: the header bar states location, not identity. It rendered `pageTitle` as an `<h1>`, so every page that also renders its own heading — which every packaged page pattern does — shipped two `h1` elements and printed the same words twice on the route. The header is now a `<nav aria-label="Breadcrumb">`. `pageTitle` still works and renders as a single-crumb trail, so existing consumers keep working while they migrate to `breadcrumbs`
- `AppShell`: `pageTitle` no longer defaults to `'Dashboard'`. A default page title is a guess about someone else's app, and it printed "Dashboard" over every route that never set the prop. With neither `pageTitle` nor `breadcrumbs` supplied the header now renders no trail and no separator
- `AppPageHero`: `compact` is the page-pattern header, so it is now genuinely compact — tighter padding, a smaller icon tile and eyebrow, the title down a step, a softer glow. It introduces a route without eating the fold above dense content. The full-size hero is untouched
- `AppPageHero`: the title top-aligns with the icon tile beside it. The tile starts at the top inset while the title carried default half-leading — roughly 4px above the cap — so it read as sitting low. `items-start` and `leading-tight` put the cap height on the same top line
- Ecosystem packages: `@olwiba/dx` 0.0.20 → 0.0.23, `@olwiba/cn` 0.1.26 → 0.1.35, `@olwiba/docs` 0.1.38 → 0.1.40

### Fixed

- `AppShell`: a page taller than the shell spilled its content over the footer. `SidebarInset` is a scrolling flex column, so its children shrink to fit by default — the content box was compressed below its intrinsic height while its children kept rendering at full height, painting over whatever sat beneath. On the dashboard demo a 1054px page rendered into a 544px box and overflowed 500px, and the footer then tracked the scroll. The shell now owns the height chain outright (`flex min-h-0 grow shrink-0 flex-col`) because a consumer cannot express it correctly: a route passing `flex-1` through `contentClassName` gets a basis of 0 and sizes to the available space, ignoring its own content. Short pages grow and settle the footer at the bottom, long pages keep their intrinsic height and scroll. Verified across all seven page patterns — content height now equals content `scrollHeight` in every case
- `AppPageHero`: `description` rendered inside a `<p>`. It takes a `ReactNode` and callers pass multiple paragraphs, so this nested `<p>` in `<p>` — invalid HTML that the parser silently unnests, producing a client tree that does not match the server's and breaking hydration. It is a `<div>` now

### Note

- Routes that passed flex plumbing through `AppShell`'s `contentClassName` should stop; the shell supplies it. A route that wants to fill the leftover height puts `flex-1` on its own root instead

## 0.2.22

No user-facing changes.

## 0.2.21

### Added

- `AppShellUser.onSettings` puts a Settings item in the user dropdown, beside Billing and Notifications. The group still only renders when at least one of the three handlers is supplied, so a shell that passes none is unchanged

### Changed

- `OlwibaUIProvider`: `mode` is now a controlled value rather than a seed. It was read once as `useState`'s initial argument, so an app whose mode lives in an external store — a settings screen, a URL param, a persisted preference — set the prop, watched it change, and saw nothing happen after first render. `mode` now wins whenever it is supplied. Omit it and the provider still starts at `default` and still lets descendants drive it through `setMode` from `useOlwibaUI()`, so nothing changes for the uncontrolled case
- `AppShell`: the avatar fallback is a bird on a generated gradient, replacing the initials introduced in 0.2.18. Initials carry a person's name twice over — it is already spelled out next to the avatar in the sidebar and again in the dropdown — while reducing everyone to two letters. The artwork is a stable miniature identity instead: an FNV-1a hash picks three hues and the gradient angle, so two accounts at the same domain are told apart by shape and colour rather than by a shared prefix. Lightness is bounded so the white bird stays legible on every result, and the radial highlight adds depth without a fourth random colour. `initialsOf` is gone
- `AppShell`: the identity seed is now the lowercased name and email together, not the email alone, so the artwork derives from the whole identity and does not shift with a change of case in what an app happens to pass

### Fixed

- `AppPageHero`: the decorative glow blobs swallowed clicks. `::after` is the section's last child and everything sits at `z-index: auto`, so the bottom-left blob paints over the header content beneath it. At narrow widths the action row stacks below the copy and lands squarely in that blob — which is how a visible, correctly wired button stops responding. Both pseudo-elements are now `pointer-events-none`, which is all they ever needed to be
- `AppShell`: `SidebarInset` scrolls in contained mode too. The `overflow-y-auto` was skipped when `contained` was set, on the assumption that the host page owned the scroll — but a contained shell is bounded by its own container, so the overflow had nowhere to go and long content was cut off instead of scrolling

### Docs

- The `OlwibaUIProvider` page documents `mode`: what passing it means, what omitting it means, and the prop on the API table alongside `isMobile`

## 0.2.20

### Added

- `surface` on every marketing section: `'card'` (the existing opaque island), `'soft'` (translucent and blurred, so an ambient page background shows through), or `'plain'` (no panel at all). Defaults to `'card'`, so a page that never sets it renders exactly as before. A page with an aura or gradient behind it previously had no way to stop its sections stacking up as a run of opaque slabs over the top of it
- `MarketingSurfaceProvider` sets the default surface for a whole page. "This page has an ambient background, so its sections should not be opaque" is one decision, and making it once beats repeating it per section and having a newly added section silently default back to an island
- `useSectionSurface(override?)` is exported for consumers rendering their own sections alongside the packaged ones, so a locally-built section can match the page's surface instead of hard-coding the island classes

### Changed

- The panel classes were copy-pasted inline into all 15 marketing sections. They now come from one place. `overflow-hidden` is kept on every surface including `'plain'` — the marquee and carousel sections clip their own content against it

## 0.2.19

### Added

- PrimarySlot, for a hero whose first action is the product

### Fixed

- Supply props for marketing demos

## 0.2.18

### Changed

- `AppShell`: the sidebar brand is no longer a link or a button. It navigated to `brand.href`, duplicating the Dashboard nav item directly beneath it, and as a `SidebarMenuButton` it lit up on hover — advertising an interaction whose only outcome was a destination already on screen. A masthead identifies; the nav navigates. `brand.href` stays on the type and is still used by `Navbar` and `Footer`, where the lockup genuinely is the way home
- `AppShell`: avatar fallbacks get a colour derived from a hash of the user's email, replacing one grey square for everybody. Stable per account across devices and sessions with nothing stored, so a face is recognisable at a glance in a list. Lightness and chroma are fixed so the whole set sits at one weight and white text clears contrast on every hue; only the hue moves. Deliberately not the brand colour — every user wearing `--primary` reads as app chrome rather than as a person. The collapsed-rail avatar also had a literal `grayscale` class, now removed

### Fixed

- `AppShell`: the sidebar brand name sat low against the logo beside it, the same defect fixed in `Navbar` and `Footer` in 0.2.17, and now with the same `text-box-trim: trim-both` / `text-box-edge: ex alphabetic`. That span previously carried `truncate`, and an `alphabetic` under edge puts the box bottom on the baseline — which would shear the descenders off a name containing g, y or p. Clipping therefore moves to the parent, which already has `overflow-hidden` and is 32px tall, so a long name is cut where there is room below the baseline. The cost is the ellipsis: an overlong name now ends at the sidebar edge rather than in "…"
- `AppShell`: initials are taken from a name's words, or from the local part of an email. `ollie@nestrrr.com` produced `OL@` from a raw two-character slice, and every address at a shared domain collided; `Ollie Bannister` now gives `OB`

### Docs

- The Navbar preview rendered nothing — its demo was `<Navbar />` with no props and threw on `brand.href`, since `brand` and `navLinks` are both required
- Navbar and AppShell demos share one brand lockup (`site/lib/demo-brand.tsx`) rather than two copies, since the point of showing it in both places is that they agree

## 0.2.17

### Fixed

- `Navbar` and `Footer`: the brand name sat low against the logo beside it. `items-center` centres the text's *box*, and that box reserves room for ascenders and descenders a wordmark may not use — so an all-lowercase name (nestrrr) rendered with dead air above it. Now trimmed to the glyphs with `text-box-trim: trim-both` / `text-box-edge: ex alphabetic`. `ex` rather than `cap` because these wordmarks are lowercase; a capitalised name wants `cap`, or its capitals overflow the trimmed box and read high. `leading-none` is kept as the fallback for browsers without `text-box-trim` (no Firefox yet), where it degrades to the previous behaviour instead of breaking
- Docs: the Navbar preview rendered nothing. Its demo was `<Navbar />` with no props, which threw on `brand.href` before painting — `brand` and `navLinks` are both required

### Note

- `AppShell`'s sidebar brand has the same low-sitting name but is deliberately untouched: that span carries `truncate`, and an `alphabetic` under-edge combined with `overflow: hidden` would shear the descenders off a name containing g, y or p











## 0.2.16

### Changed

- Add reusable app page hero

## 0.2.15

No user-facing changes.

## 0.2.14

### Added

- `AuthSection` — new `framed` prop for the centered layout, for an auth screen rendered inside a page that already has a navbar, a footer and its own background. Standalone, the section owns the viewport: it paints the background, applies its own horizontal padding and stretches to `min-h-dvh`. That is right when the sign-in card is the only thing on the page, and wrong as soon as there is chrome around it — the padding lands on top of the frame's, so the card sits in a double gutter, and a full-viewport section guarantees the footer starts below the fold on every auth route. `framed` drops all three. The card then fills the content column on a phone, the way `ContactSection` does, and only takes its `max-w-md` reading width from `sm` up, where there is room for the page to centre it. Default is unchanged, so existing standalone auth pages need no edit.

## 0.2.13

### Added

- `PricingCard` / `PricingSection` — new `priceEffect` prop, choosing how the price transitions when a cadence toggle swaps it. Takes the same `AnimatedSwapEffect` names or a full spec. Omit it and nothing changes: the effect still comes from the current UI mode (`fade` in default, `roll` in playful, `slide` in smooth), which is what a product that has committed to a mode wants. Set it when the price alone should read as an odometer — it is the one number a visitor is asked to compare across cadences — without moving the whole app to playful.

## 0.2.12

### Fixed

- `AuthSection` — the centred layout no longer traps its own content on mobile. It used `min-h-screen` with `justify-center`: `100vh` is the viewport measured with the browser chrome retracted, so the box was taller than the visible area and resized underneath the content as the URL bar hid and showed; and a flex item centred with `justify-center` that outgrows its container overflows in *both* directions, with the overflow above the top edge unreachable by scrolling. On a sign-up form — name, email, password, social buttons, keyboard covering half the viewport — that put the card's own title out of reach. Now `min-h-dvh` with auto margins, which collapse when free space runs out, so the card stays reachable. Vertical centring starts at `sm`; below that the form flows from the top with padding, matching how `ContactSection` reads on mobile. The brand slot now sits inside the centred column rather than above it, so it scrolls with the card instead of pinning to the top.

## 0.2.11

### Added

- `AnimatedSwap` — animates the replacement of any content when its swap key changes, with `roll`, `fade` and `slide` effects, a custom effect spec escape hatch, and a default chosen by the current UI mode

### Fixed

- The sidebar logo no longer clips its corner while the rail collapses

## 0.2.10

No user-facing changes.

## 0.2.9

### Added

- Make the plan CTA actually do something

## 0.2.8

### Added

- Arbitrary billing cadences and a count-aware grid

## 0.2.7

### Added

- `DataView` (app) — one collection rendered either as a grid of cards or as a table, from a single set of data: you supply a card renderer and table columns, it picks the view. Cards are for "what arrived recently", the table for comparing many rows; switching between them shouldn't mean two page implementations that drift apart. The `ready` gate is the reason this is a component and not a snippet — a persisted preference can't be read during SSR or the first client render, so rendering the default immediately either mismatches on hydration or flashes the wrong view at anyone who chose the other one.
- `useViewMode` — remembered cards/list preference on top of `useLocalStorage`. Returns the fallback on the server and the first client render, then settles to the stored value, with `ready` telling callers when the real answer has arrived. The key (`'view-mode'`) is shared by default so the choice reads as one product-wide preference; pass a distinct key where a page wants its own.
- `ViewToggle` — controlled two-state segmented control for cards vs. list, with `aria-pressed` and overridable labels. Pair with `useViewMode`.
- `MediaCard` — a `Card` with an optional banner (`wide` 3:1, `video`, or `square`) and a bottom-pinned footer, so the primary action sits on a shared baseline across a row however unevenly the titles above it wrap. The banner is a `ReactNode` rather than a URL — that's the difference from `ImageCard`, which stays the right choice when you actually have a src. `h-full` is on the card itself, so a bare `<MediaCard>` fills its grid cell without every caller asking.
- New `ViewMode`, `UseViewModeReturn`, `DataViewProps`, `MediaCardProps`, `ViewToggleProps`, and `AppGridColumns` types exported.

### Changed

- `AppGrid` — `columns` now accepts `5` and `6`, and `gap` accepts `none`. Existing breakpoint ramps were retuned: multi-column layouts now split at `sm` instead of `md`, and `columns={4}` gains an intermediate 3-column step at `lg` rather than jumping from 2 to 4. `AppGridCell` spans move with them (`span={1}`/`span={2}` are now `sm:`-prefixed, `span={3}` is `lg:`). Existing grids will break to multiple columns earlier than before; no API change is needed, but the layout shifts on small tablets.

### Fixed

- `Navbar` — mobile drawer now closes on every link, including the primary and secondary CTAs, which previously had no close handler at all and left the sheet open over the new page. Handlers moved to `onClickCapture` so they fire even when a custom `renderLink` stops propagation on its own anchor.

## 0.2.6

### Fixed

- `AppShell` — content wrapper (`children`, between header and page) had no padding at all, so every consuming page had to remember its own `p-6` or content ran flush against the sidebar/header chrome. Some did, some didn't. Now defaults to `p-6` via new `contentClassName` prop; override to `''` for a genuinely edge-to-edge page.

## 0.2.5

### Added

- `UpdateBanner` (app) — slide-in "new deploy shipped, refresh this tab" banner: polls an app-provided version endpoint, compares against the build-time version baked into the running bundle, one-click refresh with optional `onRefresh` hook. Harvested from rmBot. Distinct from the existing `VersionBanner` (release-announcement strip), which is unchanged.

## 0.2.4

### Added

- `StepsSection` — new `variant="timeline"`: numbered circles on a vertical accent line whose ends fade via gradient; step groups chain through a new `groups` prop with interstitial `after` content (the line fades out after a group and fades back in before the next), numbering continues across groups. Harvested from the rmBot how-it-works page.
- `StepItem.description` widened from `string` to `ReactNode` (non-breaking) — code chips, forms, and demo cards work inside steps.
- New `StepGroup` type exported.

## 0.2.3

### Fixed

- `PricingSection` — price no longer hardcodes a `$` prefix; new `currency` prop (default `'$'`, unchanged for existing consumers) lets non-USD products set their own symbol.
- `PricingSection` — a `highlighted` plan with no active `foundingDeadline` no longer unconditionally shows a "Founding member" badge. New `highlightedBadgeLabel` prop controls the fallback text (defaults to `'Founding member'` for backward compatibility — pass `''` to show no badge, same pattern as the existing `saveBadge` prop).

## 0.2.2

### Fixed

- `AppShell` — sidebar brand header no longer clips the logo: the padding override targeted a `data-slot` attribute the Sidebar primitives never emit, so it silently never applied. The brand row now uses the `lg` button size and collapses to a clean 32px square on the icon rail, with the brand text hidden
- `AppShell` — the logo slot is now neutral: it centers your logo in a 32px box without painting its own primary background, so logos that bring their own chrome are no longer double-boxed. Name-only brands keep the primary-colored fallback tile
- `AppShell` — footer user button gets the same collapsed-rail sizing, so the avatar no longer clips on the icon rail; the sidebar header gains vertical padding to separate the brand from the nav

### Changed

- Ecosystem package updates

## 0.2.1

### Added

- `Chart` — theme-aware line, area, bar, and donut charts in one component; `type` switches the form. Colors come from the `--chart-1..5` theme tokens in fixed order (overridable per series), legends render automatically for multiple series, tooltips are always on
- `Sortable` — new mechanic: wraps any children in drag-to-reorder behavior, controlled via `items`/`onReorder`. Supports `vertical`, `horizontal`, and `grid` directions, with keyboard reordering out of the box (space to lift, arrows to move, space to drop)

Each new piece ships with a docs page, live demo, and sandbox.

## 0.2.0

### Breaking

- `CarouselSection` removed — use `FeaturesSection` with `layout="carousel"` instead
- `CtaCardSection` removed — use `CtaSection` with `variant="showcase"` instead

### Added

- **Mechanics** — new component group for behavior wrappers: components you put other components inside to gain an interaction pattern, with its own docs section
- `Carousel` — the first mechanic: wraps any children in a horizontal scroll-snap track with prev/next controls
- `FeaturesSection` — new `layout` prop (`"grid"` | `"carousel"`), powered by `Carousel`
- `CtaSection` — new `variant="showcase"`, a theme-token rebuild of the old `CtaCardSection` with a mode-aware shell
- `NotificationsPopover` — bell with unread badge and a persistent inbox popover; complements `notify()` toasts (the toast announces, the popover holds history)
- `ActivityFeed` — vertical timeline with avatar/icon markers and a connecting rail
- `notify()` — new `error` and `warning` toast variants

Each new piece ships with a docs page, live demo, and sandbox.

### Changed

- `ContactSection`, `NewsletterSection`, `TeamSection`, and `HeroSection` are now mode-aware and use mode-aware primitives (`Button`, `Input`, `Textarea`, `Badge`)

### Fixed

- `CommandMenu` — palette now opens when used with `onOpenChange` but no `open` prop
- `BillingPanel` — usage progress clamps to 100 and guards against `limit=0`; over-limit metrics render destructive; invoice sorting disabled (display strings sorted incorrectly)
- `OnboardingWizard` — a rejected `onNext` no longer leaves the wizard stuck in a pending state; the error message is surfaced instead; stepper `aria-current`, screen-reader step titles, loading spinner
- `FileUpload` — single mode with `maxFiles=1` replaces the queued file instead of erroring; drag highlight no longer flickers over child elements; Space on the drop zone no longer scrolls
- `TeamMembersPanel` — actions column and invite button hide when their handlers are omitted; invite dialog is a real form (Enter submits, native email validation, fields reset per open)
- `DataTable` — selected-row count shows on single-page tables; `aria-sort` on sortable headers; `onRowClick` rows are keyboard-reachable
- `AuthSection` — SSO button on signup, loading spinner, and error/success states announced via `role="alert"`/`role="status"`

## 0.1.15

### Added

- `AuthSection` — new `forgot-password`, `reset-password`, and `verify` (OTP) modes on the existing form
- `DataTable` — sortable, filterable, paginated table built on TanStack Table
- `FileUpload` — drag-and-drop file picker with validated queue
- `CommandMenu` — global Cmd+K / Ctrl+K command palette
- `notify()` / `NotificationToast` — rich toast notifications via sonner
- `SettingsSection` — reusable settings-page row block
- `TeamMembersPanel` — member list with role management and invite dialog
- `BillingPanel` — in-app plan, usage, payment method, and invoice history view
- `OnboardingWizard` — stateful multi-step onboarding flow

Each new block ships with a docs page, live demo, and sandbox.

## 0.1.14

### Fixed

- Export Enchanted

## 0.1.13

### Added

- Bug report + feature request links in footer and docs
- Share-feedback sidebar dialog + client bundle leak fix
- Share hero section spacing

## 0.1.12

### Fixed

- `AuthSection` prefill glow now renders with `color-mix` for correct theming.
- Mobile fixes for the `Navbar` drawer and diagram components (`FlowBracket`, `BrandColorSwitchMinimal`).

## 0.1.11

No user-facing changes.

## 0.1.10

No user-facing changes.

## 0.1.9

No user-facing changes.

## 0.1.8

### Fixed

- Move docs to dev dependency
- Authenticate GitHub Packages publish

## 0.1.7

No user-facing changes.

## 0.1.6

### Added

- Emoji steps, configurable TeamSection, FlowBracket/Connector animation
- Update ChangelogCard, barrel exports, add marketing section components
- Add ComparisonSection, QualificationSection, AnimatedPill, CountdownTimer

### Changed

- Ignore *.stackdump files
- Tidy CHANGELOG and add missing 0.1.3 entry
- Rewrite 0.1.4 and 0.1.5 changelog entries

### Fixed

- Use bg-card to match other marketing block sections

## 0.1.5

### Changed

- Updated ecosystem packages: `@olwiba/docs` 0.1.27 → 0.1.29.

## 0.1.4

### Changed

- Updated ecosystem packages: `@olwiba/dx` 0.0.10 → 0.0.18, `@olwiba/cn` 0.1.17 → 0.1.20, `@olwiba/docs` 0.1.25 → 0.1.27.
- Publish workflow now accepts a `tag` input via `workflow_dispatch` for manual republishing of a specific release tag.

## 0.1.3

### Added

- Mode support for `FeatureCard`, `TestimonialCard`, and `PricingCard`.
- Mode awareness for marketing section containers.

## 0.1.2

No user-facing changes.

## 0.1.1

No user-facing changes.

## 0.1.0

No user-facing changes.

## 0.0.46

No user-facing changes.

## 0.0.45

No user-facing changes.

## 0.0.44

No user-facing changes.

## 0.0.43

No user-facing changes.

## 0.0.42

No user-facing changes.

## 0.0.41

### Changed

- Updated ecosystem package dependencies

## 0.0.38

### Added

- `ChangelogCard` and `ChangelogList` for product and package changelog pages.

## 0.0.37

### Changed

- `ContactSection` and `NewsletterSection` accept optional copy and contact-info props for template consumers.

## 0.0.35

No user-facing changes.

## 0.0.34

No user-facing changes.

## 0.0.33

No user-facing changes.

## 0.0.29

### Fixed

- `Switch`: removed invalid `mode` prop pass-through — CN Switch has no `mode` prop

## 0.0.27

### Added

- `IsometricPlane` component and `iso:generate` pipeline now wired up and available for use

## 0.0.20

### Added

- `UpgradePrompt` as a reusable app-level upgrade/paywall block in `@olwiba/ui`, with `banner` and `comparison` variants.

### Changed

- Generalized the upgrade block API so products provide their own copy, pricing, plan labels, limits, and comparison rows instead of inheriting rmBot-specific assumptions.
- Documented the new block in the package README with a downstream-configurable example.

## 0.0.14

### Fixed

- Synced `bun.lock` with the `@olwiba/docs` dependency update so CI `bun install --frozen-lockfile` succeeds during release workflows.

## 0.0.13

### Changed

- Docs routing now consumes `DocsLayout` directly from `@olwiba/docs` and removes local `DocsLayout` / `DocsSidebar` forks, aligning UI with the shared docs-shell source-of-truth pipeline.
- Updated docs package dependency to `0.1.12`.
- UI dev banner config now uses the shared segmented banner API and responsive fallback behavior synced from upstream docs/CN tooling.

## 0.0.11

### Fixed

- **`DashboardShellBlock`** — `SidebarProvider` uses `h-full min-h-0` when `sidebarPosition="contained"` (or `demo`) so docs sandboxes size to the preview frame instead of `100svh`.
- **`DocumentSidebarBlock` / `ApplicationSidebarBlock`** — provider + contained sidebar for docs-style shell demos.
- **`DocsSandbox`** — shell preview frame matches `@olwiba/docs` `Sandbox`: no padding, flex column + `min-h-0` for embedded chrome.

## 0.0.6

### Fixed

- Updated `@olwiba/cn` to `0.1.5` — picks up the correct `mode?: "playful" | "smooth"` types for Card, Input, Textarea, Checkbox, and Switch (0.1.4 shipped stale compiled output for these components).

## 0.0.5

### Fixed

- Updated `@olwiba/cn` dependency to `0.1.4` to pick up the `mode?: "playful" | "smooth"` Button API — the published `0.1.3` only had `playful?: boolean`, causing a DTS build failure in CI.

## 0.0.4

### Added

- `MarketingHeroSpeedBlock` — asymmetric speed-forward hero with dual-column opposing-scroll live property notification feed (preserves v1 rAF scroll pattern).
- `MonitorCardBlock` — active-state monitor card with live/paused status badge, last checked, found today/total counts, poll rate, and recent listings list.
- `NotificationFeedCard` — compact property card with title, meta, source badge, and found timestamp; used inside `MonitorCardBlock` and `MarketingHeroSpeedBlock`.
- `UpgradePromptBlock` — freemium gate component in two variants: `inline` (dashed-border card in monitor list) and `modal` (tier comparison table + upgrade CTA).
- `WhatsAppLinkBlock` — pairing code display with live 5-minute countdown, copy-to-clipboard, regenerate link, and connected state with masked phone number.
- All new block types exported from the package root (`MarketingHeroSpeedBlockProps`, `MonitorCardBlockProps`, `NotificationFeedCardProps`, `PropertyItem`, `UpgradePromptBlockProps`, `WhatsAppLinkBlockProps`).

## 0.0.3

### Changed

- Updated `@olwiba/docs` dependency to `^0.1.5` — picks up search ESC fix, primary-color copy tick icons, consistent `DocsCopyPage` dropdown, mobile layout improvements, and clickable sidebar/mobile-nav category headings.

### Removed

- `confetti` removed from public API — `fireConfetti` and `src/lib/confetti.ts` are no longer exported. The confetti effect on `CopyCommandButton` is handled internally via the CN site; it is not part of the `@olwiba/ui` package surface.

## 0.0.2

### Added

- GitHub publish workflow (`.github/workflows/publish-package.yml`) to publish to GitHub Packages and attach `.tgz` package artifacts to workflow runs/releases.

### Changed

- Release and publish configuration now targets GitHub Packages instead of the previous private registry.
- Docker dependency install now resolves `@olwiba/*` and `@genesis/*` scopes from `https://npm.pkg.github.com/`.
- Updated `@olwiba/cn` and `@olwiba/docs` dependency ranges to `^0.1.2`.

### Fixed

- TypeScript local package resolution now maps `@olwiba/ui` imports to source via tsconfig path aliases.
