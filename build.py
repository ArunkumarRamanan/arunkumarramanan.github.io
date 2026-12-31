"""Render trusted, reviewed profile content as static Pages routes."""

from pathlib import Path
from html import escape as e
import json

root = Path(__file__).resolve().parent
p = json.loads((root / "content/canonical-profile.json").read_text(encoding="utf8"))
base = "https://arunkumarramanan.github.io"
name = p["name"]
projects = p["projects"]
routes = []
nav = {
    "Work": "/work/",
    "Research": "/research/",
    "Writing": "/writing/",
    "Experience": "/experience/",
    "Résumé": "/resume/",
    "Contact": "/contact/",
}


def write(path, text):
    f = root / path.lstrip("/")
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(text + "\n", encoding="utf8")


def links(items, current=None):
    return " ".join(
        '<a href="'
        + url
        + '"'
        + (' aria-current="page"' if url == current else "")
        + ">"
        + e(title)
        + ("</a>" if not url.startswith("https:") else " ↗</a>")
        for title, url in items.items()
    )


def page(path, title, desc, body, label="Field notes", article=False):
    url = base + path
    heading = e(title)
    full = heading + " · " + name if path != "/" else name + " | " + e(p["headline"])
    desc = e(desc)
    image = base + p["visual"]["preview"]
    person = {
        "@type": "Person",
        "name": name,
        "url": base + "/",
        "sameAs": [p["profiles"]["GitHub"]],
        "jobTitle": p["headline"],
    }
    data = [
        {"@type": "Article", "headline": title, "url": url, "author": person}
        if article
        else {"@type": "WebPage", "name": title, "url": url, "about": person}
    ]
    if path == "/":
        data = [person, {"@type": "WebSite", "name": name, "url": url}]
    schema = "".join(
        '<script type="application/ld+json">'
        + json.dumps({"@context": "https://schema.org", **item})
        + "</script>"
        for item in data
    )
    intro = (
        ""
        if path == "/"
        else f'<div class="opening"><small>{e(label)}</small><h1>{heading}</h1><p class="lead">{desc}</p></div>'
    )
    if path != "/404.html":
        routes.append(url)
    write(
        path + ("index.html" if path.endswith("/") else ""),
        f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{full}</title><meta name="description" content="{desc}"><link rel="canonical" href="{url}">
<meta property="og:title" content="{full}"><meta property="og:type" content="{"article" if article else "website"}"><meta property="og:url" content="{url}"><meta property="og:description" content="{desc}"><meta property="og:image" content="{image}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{image}"><meta name="twitter:title" content="{full}"><meta name="twitter:description" content="{desc}">
<link rel="icon" href="/brand/icon.svg"><link rel="stylesheet" href="/atlas.css">{schema}</head>
<body><a class="skip" href="#main">Skip to content</a><header><a class="mark" href="/"><img src="/brand/icon.svg" alt="" width="32" height="32">{name}</a><nav aria-label="Primary">{links(nav, path)}</nav></header>
<main id="main">{intro}{body}</main>
<footer><strong>{name}</strong><nav aria-label="More">{links({"About": "/about/", "Skills": "/skills/", "Contact": "/contact/", **p["profiles"]})}</nav></footer></body></html>""",
    )


def row(title, text, label=""):
    return f"<section><div><small>{e(label)}</small><h2>{e(title)}</h2></div><div>{text}</div></section>"


def listing(items):
    return "".join(row(k, e(v)) for k, v in items.items())


def route(c):
    return "/work/" + c["slug"] + "/"


def plate(i, flow):
    # A route through four stations, staggered to keep labels legible on phones.
    points = [
        [(28, 105), (113, 48), (215, 105), (306, 48)],
        [(28, 48), (113, 105), (215, 105), (306, 48)],
        [(28, 105), (113, 105), (215, 48), (306, 48)],
        [(28, 48), (113, 48), (215, 105), (306, 105)],
    ][i]
    line = " ".join(f"{x},{y}" for x, y in points)
    ticks = "".join(
        f'<path d="M{x} 18v120" stroke="#c4d7ce" stroke-dasharray="2 4"/>'
        for x, y in points
    )
    nodes = "".join(
        f'<circle cx="{x}" cy="{y}" r="10" fill="#faf9f5" stroke="#006451"/><text x="{x}" y="{y + 4}">{j + 1}</text><text x="{max(42, min(291, x))}" y="{y + (-19 if y < 80 else 27)}">{e(t)}</text>'
        for j, ((x, y), t) in enumerate(zip(points, flow))
    )
    return f'<figure><small>Fig. 0{i + 1} / Conceptual sequence</small><svg viewBox="0 0 334 153" role="img" aria-label="{e(" → ".join(flow))}">{ticks}<polyline points="{line}" stroke="#006451" stroke-width="2" fill="none"/>{nodes}</svg></figure>'


cards = "".join(
    f'<a class="card" href="{route(c)}"><small>0{i + 1} / {e(c["status"])}</small><h3>{e(c["title"])} ↗</h3>{e(c["summary"])}</a>'
    for i, c in enumerate(projects)
)
work = f'<div id="tab-content-2"><h2 id="tab-2">Selected work</h2><div class="grid">{cards}</div></div>'
roles = "".join(row(t, e(s), d) for d, t, s in p["roles"])
edu = row(
    "Education",
    e(p["education"]) + "<p>" + e(p["coursework"]) + "</p>",
    "Degree / additional coursework",
) + row("Community", e(p["community"]))
contact = f'<a href="mailto:{p["email"]}">{p["email"]}</a>'
cta = (
    '<div class="actions">'
    + links(
        {
            "Explore selected work": "/work/",
            "View résumé": "/resume/",
            "Contact": "/contact/",
        }
    )
    + "</div>"
)
hero = f"""<div class="hero" id="about-me"><div id="tab-content-1"><small id="tab-1">DeepBrainz AI / Founder, CEO &amp; CPTO</small><h1>{name}</h1><strong>{e(p["headline"])}</strong><p>{p["bios"][0]}</p>{cta}</div>
<aside>{plate(0, projects[0]["flow"])}<a href="/work/agentfoundry/">Inside AgentFoundry →</a><p>From a tool permission to a human decision. An engineering case study.</p></aside></div>"""
paths = (
    row(
        "Hiring",
        links(
            {
                "Résumé & download": "/resume/",
                "Skills with examples": "/skills/",
                "Experience": "/experience/",
            }
        ),
        "01 / Recruiters",
    )
    + row(
        "Collaboration",
        links(
            {
                "Research questions": "/research/",
                "Writing": "/writing/",
                **p["profiles"],
            }
        ),
        "02 / Technical peers",
    )
    + row(
        "Product inquiries",
        links(
            {
                "Research workflows": "/work/lexopedia/",
                "Product map": "/work/#map",
                "Discuss a use case": "/contact/",
            }
        ),
        "03 / Partners",
    )
)
legacy = "".join(
    f'<div id="tab-content-{i}"><a id="tab-{i}" href="/{path}">{title} →</a></div>'
    for i, title, path in [
        (3, "Technical skills", "skills/"),
        (4, "Education", "experience/#education"),
        (5, "Full experience", "experience/"),
    ]
)
page(
    "/",
    name,
    "AI systems founder in Bengaluru working on governed software agents, research tools and reasoning models at DeepBrainz.",
    hero
    + work
    + row("Current focus", p["bios"][1] + ' <a href="/about/">About me →</a>')
    + legacy
    + paths
    + row("Get in touch", contact, p["location"]),
)
page(
    "/work/",
    "Selected case studies",
    "Explore engineering decisions, public model files and the limits of the historical record.",
    work + '<h2 id="map">Project map</h2>' + listing(p["taxonomy"]),
    "Portfolio / 01–04",
)
for i, c in enumerate(projects):
    body = (
        row("Problem", c["problem"])
        + row("My contribution", c["role"])
        + row("What exists", c["built"])
        + plate(i, c["flow"])
        + row("Architecture", c["design"])
        + row(
            "Verification",
            c["evidence"] + '<div class="sources">' + links(c["links"]) + "</div>",
        )
        + row("Limitations", c["limits"])
        + row("Open question", c["next"])
        + row(
            "Continue",
            links(
                {
                    "Next: " + projects[(i + 1) % 4]["title"]: route(
                        projects[(i + 1) % 4]
                    ),
                    "All work": "/work/",
                    "Contact": "/contact/",
                }
            ),
        )
    )
    page(
        route(c),
        c["title"],
        c["summary"],
        "<article>" + body + "</article>",
        f"Case 0{i + 1} / " + c["period"] + " / " + c["status"],
        True,
    )
page(
    "/about/",
    "About me",
    p["bios"][1],
    row("Background", p["bios"][2])
    + row(
        "Working principle",
        "Keep the original question, the actions taken and the evidence for a decision together. If a reviewer cannot tell what changed, I want to shorten the path back to the source.",
    )
    + cta,
    p["location"],
)
page(
    "/experience/",
    "Experience",
    "I have held overlapping founder and research roles. My independent work also overlapped university study.",
    roles + '<div id="education">' + edu + "</div>" + cta,
    "Career / by starting period and scope",
)
page(
    "/skills/",
    "Technical areas",
    "I separate implementation work from tools I use and questions I am still studying.",
    listing(p["skills"]) + work,
    "Capabilities / evidence",
)
page(
    "/research/",
    "Research",
    "At DeepBrainz Labs I study how models reason across repeated steps and how people evaluate the result.",
    row(
        "Model releases",
        projects[1]["summary"]
        + " "
        + links({"R1 release guide": route(projects[1]), **projects[1]["links"]}),
        "Published artifacts",
    )
    + row(
        "Agent evaluation",
        "My proposed Harness experiment would hold the task fixed and vary the approval policy. Count missed escalations separately from unnecessary interruptions. This experiment has not been run.",
        "Proposal / safety",
    )
    + row(
        "Memory and planning",
        "When a plan changes, which remembered permissions should expire? "
        + links(
            {"Review workflow": route(projects[0]), "Discuss research": "/contact/"}
        ),
        "Open question",
    ),
)
page(
    "/writing/",
    "Writing",
    "My essays on product decisions and engineering practice in The Product Thinking Playbook.",
    "".join(
        row("Product practice", links({a: b}), d + " / Authored article")
        for a, b, d in p["writing"]
    )
    + row(
        "Project documents",
        links(
            {"R1 model cards": route(projects[1]), "Engineering case studies": "/work/"}
        ),
        "Technical material · not peer-reviewed papers",
    ),
    "Selected articles",
)
page(
    "/resume/",
    "Résumé",
    p["headline"] + " · " + p["location"],
    f'<a class="button" href="/CV.pdf" download>Download résumé (PDF)</a><p>{contact}</p>'
    + roles
    + edu
    + work,
    "Version " + p["version"] + " / Updated " + p["revision"],
)
page(
    "/contact/",
    "Contact",
    "For hiring, research collaboration or a product conversation, email me with the problem you are working on.",
    row("Email", contact) + row("Profiles", links(p["profiles"])) + paths,
    p["location"],
)
page(
    "/404.html",
    "Page not found",
    "This address may have changed. Browse the current portfolio or return home.",
    links({"Home": "/", **nav}),
    "404",
)
write(
    "sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    + "".join("<url><loc>" + url + "</loc></url>" for url in routes)
    + "</urlset>",
)
write("robots.txt", "User-agent: *\nAllow: /\nSitemap: " + base + "/sitemap.xml")
write(".nojekyll", "")
print("Rendered", len(routes), "canonical routes and 404")
