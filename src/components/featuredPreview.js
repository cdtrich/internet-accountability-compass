import { FileAttachment } from "observablehq:stdlib";
import { basePath } from "./basePath.js";

// Tiles = the three latest posts on /perspectives, newest first. Images are the
// same files as the posts' hero images in src/perspectives.md.
const fragmentingImage = await FileAttachment(
  "../img/sebastian-schuster-J2oTWo3m018-unsplash.jpg",
).url();
const wsisImage = await FileAttachment(
  "../img/matt-reiter-QcS3_Zh0rx8-unsplash.jpg",
).url();
const chartingImage = await FileAttachment(
  "../img/johnny-appleseed-f2krpIYBrJc-unsplash.jpg",
).url();

export function featuredPreview() {
  const posts = [
    {
      title:
        "Promises Broken, Promises Kept: Fragmenting Internet Accountability in 2026",
      slug: "promises-broken-promises-kept-fragmenting-internet-accountability-in-2026",
      image: fragmentingImage,
      date: "14 December 2026",
      author: "Patryk Pawlak and Nils Berglund",
    },
    {
      title:
        "Using the Internet Accountability Compass to explore WSIS and GDC implementation",
      slug: "using-the-internet-accountability-compass-to-explore-wsis-and-gdc-implementation",
      image: wsisImage,
      date: "8 December 2026",
      author: "Nils Berglund",
    },
    {
      title: "Charting a Way for Stronger Internet Accountability",
      slug: "charting-a-way-for-stronger-internet-accountability",
      image: chartingImage,
      date: "27 May 2026",
      author: "Patryk Pawlak",
    },
  ];

  const container = document.createElement("div");
  container.innerHTML = `
    <div class="grid grid-cols-3">
      ${posts
        .map((post) => {
          const href = post.url ?? `${basePath}/perspectives#${post.slug}`;
          const external = !!post.url;
          return `
        <a href="${href}"${external ? ' target="_blank" rel="noopener"' : ""} class="blog-preview-tile">
          <div class="blog-img-wrap blog-img-wrap--tile">
            <img src="${post.image}" alt="${post.title}" loading="lazy">
          </div>
          <p class="blog-preview-title">${post.title}</p>
          <span class="blog-date">${post.date} · ${post.author}</span>
        </a>
      `;
        })
        .join("")}
    </div>
  `;

  return container.firstElementChild;
}
