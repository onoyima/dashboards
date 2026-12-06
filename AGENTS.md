# Instructions for coding agents

You were asked to "use dashboard version X". Do this:

1. **Find the version.** It is `versions/X/`. Read `versions/X/README.md` (what it is, which components it uses) and `versions/X/content.json` (the full dashboard definition). If X is not an exact id, match it against `versions/index.json` by id, name or category and say which one you picked.
2. **Copy, don't rewrite.** Copy `dist/dashboard-kit.js`, `dist/dashboard-kit.css` and `versions/X/content.json` into the project (for example `public/dashboard/`). Keep the look: theme preset, accent, navigation style, widget layout.
3. **Make the content real.** Replace the sample data in `content.json` with the project's own: brand, user, page names, metrics, table rows and so on. Follow `docs/SCHEMA.md`; each widget type's fields and an example are in `src/components/<type>/README.md`. Keep `type` values and field names exactly; change values, and add or remove widgets and pages as needed.
4. **Wire data.** If the project has a backend or CMS, serve this JSON shape from it and load it with `<div data-dashboard="/api/dashboard"></div>` or `DashboardKit.mount(element, json)`. Don't hard-code data into HTML or JS.
5. **Need a new widget?** Add it as `src/components/<name>/` in the kit (pattern in `docs/COMPONENTS.md`), run `npm run build`, and re-copy `dist/`. Don't patch `dist/` by hand.
6. **Framework projects.** In React/Next/Vue/Svelte, mount the runtime in a client-only component (`useEffect(() => DashboardKit.mount(ref.current, content), [])`) or port components 1:1 using the same props. Keep `src/styles/tokens.css` variables as design tokens.
7. **Buttons and actions.** Header actions, quick actions and kanban moves currently show a toast. Replace them with real handlers when the project needs them.
8. **Branding.** Don't add the inspiration site's names, logos or copy. Use the project's own brand.

Validate edited JSON against `docs/content.schema.json`.
