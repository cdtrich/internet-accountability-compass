# Internet Accountability Compass

An [Observable Framework](https://observablehq.com/framework) project (D3 and Observable
Plot charts, R data loaders), deployed to GitHub Pages and embedded as an iframe on the
EUI GIFI website.

To start the local preview server, run:

```
npm run dev
```

Then visit <http://localhost:3000> to preview the project.

For more, see <https://observablehq.com/framework/getting-started>.

## Project structure

```ini
.
├─ src
│  ├─ components                # JavaScript modules: charts, legends, toggles, tour, landing tiles
│  ├─ data
│  │  ├─ *.csv.R                # R data loaders (dfiFull, dfiCardinal, sources)
│  │  ├─ Internet-Accountability-Index-V3.0.xlsx   # the index workbook the loaders read
│  │  ├─ sources/               # methodological notes and source PDFs
│  │  └─ perspectives/          # PDFs linked from Perspectives posts
│  ├─ img                       # images (Perspectives post photos)
│  ├─ <ISO3>/index.md           # ~190 generated country pages (do not edit by hand)
│  ├─ 1countryPageTemplate.md   # template for the country pages
│  ├─ 1generateCountryPages.r   # writes src/<ISO3>/index.md from the template
│  ├─ index.md                  # landing page (map, key figures, featured posts)
│  ├─ countries.md, directions.md, perspectives.md, resources.md, methodology.md
│  └─ style.css, sidebar.css, modeToggle.css, …
├─ tools                        # iframe test pages
├─ nav-html.js                  # static sidebar markup (config `header`)
├─ observablehq.config.js       # project config (BASE_PATH, head, header)
├─ package.json
└─ README.md
```

## Updating content

### Perspectives posts (src/perspectives.md)

Posts are listed newest first. Each post is a block between `<!-- ─── ENTRY n ─── -->`
comments; copy an existing one. A post has:

- an image link: `<a class="blog-img-link" href="#<id>">` around
  `<div class="blog-img-wrap"><img src="./img/<file>.jpg" alt="…"></div>`. Put the photo in
  src/img/. Post images are shown at 3:2 (CSS crops other shapes to fit); save them at
  1280×853 px (twice the 640 px display width), JPEG, ideally under 250 KB. The greyscale
  and tint are added by CSS.
- `<h1 id="<id>">Title</h1>`. The id is the title in lower case with hyphens; the landing
  tiles and the Contents list link to it.
- `<span class="blog-date">14 December 2026 · Author</span>`
- the first paragraphs, then the rest inside the collapsible block:

  ```html
  <details class="blog-read-more">
  <summary><span class="label-more">Read more</span><span class="label-less">Read less</span></summary>

  …

  </details>
  ```

  CSS shows "Read more" while closed and "Read less" while open; no JS.

The Contents list (desktop side panel, and the "Contents" button on phones) is built
from the posts' `h1` ids when the page loads, so it needs no editing.

**Linking a PDF from a post.** Put the PDF in src/data/perspectives/ and open it in
Mozilla's hosted pdf.js viewer, as on the Methodology page, but from the site's own copy.
In the page's first JS block:

```js
const analysisPdf = FileAttachment("./data/perspectives/<file>.pdf").href;
const analysisPdfViewer = `https://mozilla.github.io/pdf.js/web/viewer.html?file=${encodeURIComponent(new URL(analysisPdf, location.href).href)}`;
```

and in the text: ``${html`<a href=${analysisPdfViewer} target="_blank" rel="noopener">here</a>`}``.
A plain `<a href="./data/…pdf">` is not copied into the build (the link check reports it
broken). The viewer cannot open files from `localhost`, so this link only works on the
deployed site (staging or live).

### Landing page tiles (src/components/featuredPreview.js)

The three tiles under "Featured posts and perspectives" are the three latest posts. When a
post is added or removed, edit the `posts` list (title, `slug` = the post's h1 id, date,
author) and point its image at the same file as the post's photo through
`FileAttachment("../img/<file>.jpg")`.

### Map and country toggles

The toggles on the landing page, Countries, Directions and the country pages take their
years from the data (the latest `year` in the CSVs), so after a data update they relabel
themselves ("2026 total score" / "Change 2025→2026", etc.). Their internal values stay
`"latest"` / `"historical"`.

### Country pages

src/<ISO3>/index.md are generated: edit src/1countryPageTemplate.md, then run
`Rscript src/1generateCountryPages.r` (it replaces `COUNTRY_ISO_PLACEHOLDER` with each ISO3
code and overwrites every page). Check `git diff --stat` afterwards: every page should show
the same change.

### Data

See DEV_NOTES.md ("Data refresh"): after changing a workbook in src/data/, delete the
cached CSVs so R regenerates them, then commit the regenerated CSVs (CI has no R). The
"Download the dataset" link on the Methodology page points at the current workbook.

## Command reference

| Command                 | Description                                                 |
| ----------------------- | ----------------------------------------------------------- |
| `npm install`           | Install or reinstall dependencies                           |
| `npm run dev`           | Start local preview server                                  |
| `npm run build`         | Build the static site into `./dist` and check links         |
| `npm run clean`         | Clear the local data loader cache (R loaders run again)     |
| `npm run observable`    | Run commands like `observable help`                         |

Deployment is by GitHub Actions (.github/workflows/deploy.yml) on push to `main`, not
`npm run deploy` (which targets Observable Cloud and is not used).
