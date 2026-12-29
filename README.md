# Reof Al-Qahtani: portfolio

Plain HTML, CSS and JavaScript. There is nothing to install or build.

```
portfolio/
├── index.html            Page content, English and Arabic side by side
├── style.css             Colours and fonts at the top, then one block per section
├── script.js             Settings and the project list at the top, behaviour below
├── README.md
└── assets/
    ├── favicon.svg       Browser tab icon
    ├── og-image.png      Picture shown when the link is shared (1200 × 630)
    ├── boursat-al-amal.jpg
    └── projects/         One preview image per project (1200 × 750)
```

## Add or replace a project

1. Put a 1200 × 750 image in `assets/projects/`. WebP or JPG under about 200 KB loads fast.
2. In `script.js`, copy a block in `PROJECTS`, or edit a sample one.
3. Set `image`, `url`, `title`, `summary`, `alt` and `tags`.
4. Delete the `placeholder: true` line to remove the "Placeholder" badge.

## Edit text

English is the text inside the tag; Arabic is in `data-ar` on the same tag:

```html
<h2 data-ar="المشاريع">Projects</h2>
```

## Contact form

With `FORM_ENDPOINT = ''`, the form opens the visitor's email app with the message filled in.
To send directly from the page, create a form at a service such as Formspree and paste its
address into `FORM_ENDPOINT` in `script.js`.

## Languages

The site opens in the visitor's last choice, or their browser's language.
To share one version, add `?lang=ar` or `?lang=en` to the link.

## Publish on GitHub Pages

In the repository, open Settings, then Pages, and deploy from the `main` branch, folder `/ (root)`.
The address is https://reoffaalqahtani.github.io/portfolio/

If the site moves to another address, update `og:url` and `og:image` in `index.html`,
so link previews keep working.
