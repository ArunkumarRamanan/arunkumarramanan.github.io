# Portfolio résumé

At 5683088, the live `/CV.pdf` matched the Git blob of both `CV.pdf` and `Arunkumar Venkataramanan.pdf` (607c03904b7f94a299f35a25cd4cbc64cf3fa260, 88,278 bytes, seven pages, created 20 June 2026). The six-page description in issue 4 was outdated. This profile export already ended the concurrent venture in June 2026. `Arunkumar_Venkataramanan.pdf` was a separate one-page résumé dated 1 March 2020 (78,071 bytes), with historical ranking claims not carried forward. No direct PDF filename link was found in HEAD HTML. Link only `/CV.pdf`; both earlier names preserve inbound links.

Reconcile `cv.html` with the canonical profile and issue 4 before changing version and date. From the repository root with WeasyPrint 70.0, Liberation Sans and Liberation Serif:

```sh
weasyprint --pdf-variant pdf/ua-1 docs/resume/cv.html CV.pdf
pdfinfo CV.pdf
pdfinfo -struct CV.pdf
pdfinfo -url CV.pdf
pdffonts CV.pdf
pdftotext CV.pdf -
```

Check the rendered page, reading order, links, dates and public contact, then refresh aliases:

```sh
cp CV.pdf 'Arunkumar Venkataramanan.pdf'
cp CV.pdf Arunkumar_Venkataramanan.pdf
sha256sum *.pdf
```

The export targets PDF/UA-1; structural checks are not independent certification.
