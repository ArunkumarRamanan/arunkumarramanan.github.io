# From tabs to an atlas

The previous root was a single HTML document. The mapping below is against the pre-rebuild master tree, which retains the originals in version history. No other portfolio HTML file was served from that tree.

| Old entry | Replacement |
|---|---|
| `/`, `/index.html`, `#about-me`, tab 1 | Introduction and `/about/` |
| tab 2 | `/work/` and four `/work/<slug>/` case studies; programme history goes to `/work/universal-ai/` |
| tab 3 | `/skills/` |
| tab 4 | `/experience/#education` |
| tab 5 | `/experience/` |
| Project tiles and blog links | Selected work and `/writing/`; historical inventory in `docs/editorial/` and `docs/catalogue/` |
| NextGen-AI-Platform | Separate project Pages namespace, untouched. Removed from featured navigation; no redirect that could shadow that project. |
| CV.pdf and both space/underscore full-name PDFs | `/resume/` and `/CV.pdf`; old files served as refreshed compatibility copies |
| Contact map, personal links | `/contact/`; commercial attribution, embeds and legacy map/container IDs retired |

Both `#tab-N` and `#tab-content-N` still land on relevant root content or direct links. Particle and profile wrapper IDs were layout hooks, not navigation. No script redirects.

## Retired asset groups

- `css/`, `js/`: tab and animation logic, local styles, icon fonts and plugin assets superseded by `atlas.css`, native navigation and inline figures. No Bootstrap, remote fonts, jQuery, analytics or script runtime.
- `images/`, email signature PNG: legacy article art, logos, badges, portraits and other decoration. Nothing in the new HTML consumes them. No implied reuse permission or portrait approval. Use editable brand assets instead.
- `.forestry/`, `_config.yml`, `.github/workflows/jekyll.yml`: CMS upload configuration, unused theme and container-only Jekyll build check. No Jekyll rendering or CMS writes needed. `.nojekyll` selects prebuilt files; no deployment action added.
