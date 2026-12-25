# Architecture rules
- Page share metadata (title, description, og:image, canonical on leul.tech) is set in each route's `head()` via `shareHead`, with loaders fetching project/post data; server rendering makes it crawler-visible, so never set meta tags client-side.
- Hero totals use an isolated count-up component with a tested easing function and reduced-motion bypass; this preserves exact database totals without announcing every animation frame.
- Experience entries use an accessible expandable chronological ledger, not animated cards; this separates intentional detail transitions from card hover behavior.
- Nuclear motifs are static decorative schematics with aria-hidden and a dedicated semantic accent token; this preserves blueprint styling without adding distracting motion.
- Public page mastheads use `NuclearPageHero` with woven decoration; the retired `NuclearCloud` export renders nothing to keep existing detail consumers compatible without mushroom imagery.
- GitHub language stats are a remote image with an accessible error fallback and repository link; this avoids treating repository language distribution as proficiency.
- Resolve basket asset pointers through `src/assets/basket-url.ts` on the published Lovable host because the externally hosted custom domain does not serve Lovable's relative asset proxy.

- Admin studio styling is scoped to `.admin-studio` and the lifecycle-managed body class for portalled controls; the shared public layout is omitted only on `/admin` to keep editor surfaces independent of public-page gutters.
