# Systems / Atlas — visual guide and rights register

![Proof sheet of the ten identity and case layouts](proof.png)

Prepared for review, not evidence of founder approval or publication. Use **Arunkumar Venkataramanan • AI systems founder & builder** as the text equivalent. Keep the name and role in live text even when sharing a graphic. Use empty alt for a cover adjacent to the same heading; otherwise give the project title and author. Never depend on the small folio for meaning.

## Masters and provenance

Each stem in `brand/` pairs an editable SVG with its PNG export. All artwork was drawn for this brief from geometric primitives and live type. Identity copy comes from the supplied brief; project spellings and order follow portfolio issue #4. No outside imagery, client marks, product logos or screenshots. No separate rights grant is implied.

| Stem | Pixels | Source and use |
|---|---|---|
| icon, profile | 64², 800² | Original AV initials, not a company mark. Use SVG favicon and full square profile PNG for GitHub or LinkedIn circular crops. |
| banner | 1584 × 396 | LinkedIn personal header. Avatar may obscure the left illustration; preview on mobile before posting. |
| og | 1200 × 630 | Default link preview. Use the PNG without cropping. |
| agentfoundry, deepbrainz-r, lexopedia, universal-ai | 1200 × 630 | Plates 01–04. Rotated ellipses are decorative, not models, measurements or architecture. |
| slide, social | 1920 × 1080, 1080² | Talk opener and square post. Replace the two large text nodes with a short title and the footer with the author. Keep clear of the illustration. |

No portrait approved here. Retain initials until a release and photographer credit are recorded. For an approved photo, preserve natural color, center eyes above midline and check the circular crop without retouching facial features.

From the site root run `python docs/visual/render.py` with Linux librsvg, Pillow, Liberation Serif, Liberation Mono and Lato installed. Fonts are referenced locally, not redistributed (Liberation 2 and Lato: SIL OFL 1.1). Inspect individual exports as well as `proof.png`; fallback fonts can change widths.

## Website and diagram rules

- Ivory `#faf9f5` canvas; ink `#142a35` text (14.11:1); teal `#006451` links and emphasis (6.78:1 on ivory). Underline links, use a 3px offset focus outline and never rely on hue alone.
- Serif titles 36–72px, section headings 28–40px; sans body 16–19px at 1.6 line height; mono folios 14px minimum. Wrap long names. Keep prose within 68ch.
- Use 4/8/16/24/32/48/72px spacing. Twelve columns within 1200px, 24px gutters; collapse to one column with 16px margins below 720px. Check at 320px and 200% zoom.
- Separate projects with a 1px rule, not shadows. Lead with a linked title, then scope, evidence and limitations. Keep interactive targets at least 44px high.
- Caption interpretive diagrams “Conceptual diagram”. Use labeled ink boxes, solid directed arrows for documented flows and dashed lines for proposals with a written legend. Cite the source, supply a text sequence and stack nodes on narrow screens. Never use the decorative plates as technical evidence.
