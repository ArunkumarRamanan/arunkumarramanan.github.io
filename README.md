# Arunkumar Venkataramanan · technical portfolio

Static GitHub Pages site for the domain root. Python 3.10+ standard library; no client runtime, package install or analytics required.

```sh
python3 build.py
python3 -m http.server 4784 --bind 127.0.0.1
```

Visit http://127.0.0.1:4784/ (not `file:` or a project subdirectory). Use the browser checks under `tests/` with their separate dependencies. Inspect all four case studies, the PDF and mobile navigation. Check the generated diff after rebuilding twice.

## Editing

1. Reconcile primary records and update the evidence register before changing claims. `content/canonical-profile.json` contains reviewed copy, source links, chronology, visual references and case records. Only reviewed plain text and trusted URLs belong there. Keep private evidence out of this public tree.
2. Update revision, related packs in `docs/` and résumé source together. Regenerate the PDF and compatibility copies separately. `build.py` owns templates, route inventory, metadata and conceptual SVGs. `atlas.css` owns presentation. Keep diagram labels short and check narrow screens.
3. Run the build from a clean checkout. Include generated HTML, robots, sitemap and `.nojekyll` with source changes. Remove obsolete generated paths explicitly and update [the migration map](MIGRATION.md). Never publish a local environment or confidential review material.
4. Review on a branch. After owner approval only, merge to the configured Pages branch (`master`, root for branch publishing). Check Pages settings before release; this repo does not change them. Confirm the Pages deployment, canonical home, nested routes, PDF and custom 404 on the live domain. Revert the reviewed change to roll back. Branch pushes are not isolated Pages previews.

Pages controls response headers; no custom server CSP or other header enforcement is assumed. External links open in the current tab. Contact uses the visitor’s mail application. No data collection is implemented by the site.
