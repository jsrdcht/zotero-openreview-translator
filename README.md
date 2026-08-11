# Zotero OpenReview and CVF Translators

[English](README.md) | [简体中文](README.zh-CN.md)

Unofficial [Zotero Web Translators](https://www.zotero.org/support/dev/translators) for retrieving paper metadata from OpenReview and the Computer Vision Foundation Open Access repository.

The repository contains two independent translators:

- `OpenReview.js` for `openreview.net`
- `CVF Open Access.js` for `openaccess.thecvf.com`

## Latest update: CVF Open Access support

As of 2026-08-11, the project supports individual CVF paper homepages and direct PDF pages.

## Features

### OpenReview

- Recognizes `https://openreview.net/forum?id=...` paper pages and `https://openreview.net/pdf?id=...` direct PDF pages
- Prefers OpenReview's BibTeX record and uses Zotero's official BibTeX importer
- Preserves journal and conference item types, accented author names, ISSNs, DOIs, and BibTeX notes
- Falls back to OpenReview's `citation_*` metadata when BibTeX is unavailable

### CVF Open Access

- Recognizes individual CVF HTML paper pages and direct paper PDFs
- Imports conference papers from the BibTeX embedded in `.bibref`
- Preserves complete proceedings names, months, page ranges, and LaTeX-encoded author names
- Adds the abstract from the paper page and attaches the official PDF
- Falls back to Highwire `citation_*` metadata when BibTeX is unavailable
- Normalizes saved item URLs to the canonical HTTPS paper homepage

## Installation

### Manual installation

1. Download `OpenReview.js`, `CVF Open Access.js`, or both.
2. In Zotero, open **Settings → Advanced → Files and Folders → Show Data Directory**.
3. Copy the selected `.js` files into the `translators` directory inside the Zotero data directory.
4. Restart Zotero.
5. Open the Zotero Connector preferences in your browser.
6. Choose **Advanced → Reset Translators**.
7. Reload the supported paper homepage or PDF page.

Hover over the Zotero Connector button. Depending on the site, it should say:

```text
Save to Zotero (OpenReview)
```

or:

```text
Save to Zotero (CVF Open Access)
```

Quick checks:

- OpenReview homepage: `https://openreview.net/forum?id=P6r9OxZ1vm`
- OpenReview PDF: `https://openreview.net/pdf?id=P6r9OxZ1vm`
- CVF homepage: `https://openaccess.thecvf.com/content/CVPR2026F/html/Kisel_Multimodal_Large_Language_Models_as_Image_Classifiers_CVPRF_2026_paper.html`
- CVF PDF: `https://openaccess.thecvf.com/content/CVPR2026F/papers/Kisel_Multimodal_Large_Language_Models_as_Image_Classifiers_CVPRF_2026_paper.pdf`

## How it works

Both translators follow the same high-level workflow:

1. Determine whether the current URL is a supported paper homepage or direct PDF.
2. For a PDF, derive and request the corresponding metadata-bearing HTML page.
3. Read the site's embedded BibTeX record.
4. Pass BibTeX to Zotero's built-in BibTeX importer.
5. Fill fields missing from BibTeX using page metadata.
6. Normalize the item URL and add the official PDF attachment.
7. If BibTeX is unavailable, create the item from embedded metadata.

The translators only read public metadata from their respective sites. When invoked on a PDF page, they request the matching metadata page in the current browser session. They do not send Zotero library contents, account information, or browsing history to third-party services.

## Troubleshooting

### Connector still shows `Embedded Metadata`

- Make sure the relevant `.js` file is in the active Zotero data directory.
- Restart Zotero.
- Run **Advanced → Reset Translators** in Zotero Connector.
- Wait for the page to finish loading, then reload it once more.

### Connector saves only a PDF or webpage

- Confirm that the Connector button shows `OpenReview` or `CVF Open Access` rather than a generic translator.
- Restart Zotero and reset translators after updating the files.
- For OpenReview browser verification, open the matching `forum?id=...` page once and retry from the PDF page.

## Known limitations

- Only individual paper homepages and direct paper PDFs are supported. Venue indexes, search results, and batch imports are not supported.
- CVF supplemental PDFs are intentionally excluded and are not imported as standalone papers.

## Roadmap

- Prepare the translators for submission to the official [`zotero/translators`](https://github.com/zotero/translators) repository

## Contributing

When reporting a problem, please include:

- the full paper homepage or PDF URL
- the translator name shown by Zotero Connector
- the metadata saved by Zotero
- the expected metadata from the site's BibTeX record
- a Zotero Connector Debug ID when saving fails

Do not include private reviews, author identities hidden during anonymous review, account credentials, or other non-public information in an issue.

## Disclaimer

This is an independent community project. It is not affiliated with or endorsed by Zotero, OpenReview, the Computer Vision Foundation, or the supported conferences.

## License

Licensed under the [MIT License](LICENSE).
