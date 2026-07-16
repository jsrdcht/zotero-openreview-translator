# Zotero OpenReview Translator

[English](README.md) | [简体中文](README.zh-CN.md)

An unofficial [Zotero Web Translator](https://www.zotero.org/support/dev/translators) for retrieving paper metadata from `openreview`.

When Zotero Connector visits OpenReview, it currently tends to rely on generic embedded metadata or PDF recognition. Depending on the page and publication status, the resulting item may have an incorrect type or be missing journal, conference, year, ISSN, or other fields. This translator prefers the BibTeX record provided by OpenReview and passes it to Zotero's built-in BibTeX importer. It then adds the OpenReview URL and PDF attachment.

## Features

- Recognizes OpenReview paper pages at `https://openreview.net/forum?id=...`
- Prefers OpenReview's BibTeX record and uses Zotero's official BibTeX importer instead of maintaining a separate BibTeX parser
- Preserves journal and conference item types, accented author names, ISSNs, DOIs, and BibTeX notes
- Falls back to OpenReview's `citation_*` metadata when BibTeX is unavailable

## Installation

### Manual installation

1. Download `OpenReview.js`.
2. In Zotero, open **Settings → Advanced → Files and Folders → Show Data Directory**.
3. Copy `OpenReview.js` into the `translators` directory inside the Zotero data directory.
4. Restart Zotero.
5. Open the Zotero Connector preferences in your browser.
6. Choose **Advanced → Reset Translators**.
7. Reload the OpenReview forum page.

Hover over the Zotero Connector button. It should say:

```text
Save to Zotero (OpenReview)
```

### Installation for development

1. Open Zotero.
2. Choose **Tools → Developer → Translator Editor**.
3. Select the directory containing `OpenReview.js` as the translator development directory.
4. Open **OpenReview** and click **Save to Zotero**.
5. In Zotero Connector, choose **Advanced → Reset Translators**.
6. Reload the OpenReview forum page.

See Zotero's [translator documentation](https://www.zotero.org/support/dev/translators) and [Translator Editor documentation](https://www.zotero.org/support/dev/translators/scaffold) for details.

## How it works

The translator processes a page in the following order:

1. Determine whether the current page is a supported OpenReview forum page.
2. Read the encoded BibTeX record from the page.
3. Pass the BibTeX record to Zotero's built-in BibTeX importer.
4. Normalize the OpenReview URL and add the PDF attachment.
5. If BibTeX is unavailable, create the item from OpenReview's `citation_*` metadata.

The translator only reads data that the current OpenReview page has already exposed to the browser. It does not send Zotero library contents, account information, or browsing history to third-party services.

## Troubleshooting

### Connector still shows `Embedded Metadata`

- Make sure `OpenReview.js` is in the active Zotero data directory.
- Restart Zotero.
- Run **Advanced → Reset Translators** in Zotero Connector.
- Wait for the OpenReview page to finish loading, then reload it once more.

### Connector saves only a PDF or webpage

Open the `forum?id=...` page instead of the `pdf?id=...` page, then click the Connector button again.

## Known limitations

- Only individual `openreview.net/forum?id=...` pages are currently supported. Venue listings and batch imports from search results are not supported.
- Direct `openreview.net/pdf?id=...` pages are not detected.
- Private or anonymous records are limited to metadata visible in the current browser session.
- Changes to OpenReview's page structure or the way it exposes BibTeX may require translator updates.

## Roadmap

- Complete end-to-end testing with the current stable Zotero 8 release and Zotero Connector
- Prepare the translator for submission to the official [`zotero/translators`](https://github.com/zotero/translators) repository

## Contributing

When reporting a problem, please include:

- the full OpenReview forum URL
- the translator name shown by Zotero Connector
- the metadata saved by Zotero
- the expected metadata from the OpenReview BibTeX record
- a Zotero Connector Debug ID when saving fails

Do not include private reviews, author identities hidden during anonymous review, account credentials, or other non-public information in an issue.

## Disclaimer

This is an independent community project. It is not affiliated with or endorsed by Zotero or OpenReview.

## License

Licensed under the [MIT License](LICENSE).
