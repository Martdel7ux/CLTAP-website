# CLTAP website

A static website for CLTAP (Certificate in Legal Teaching & Academic Practice). It uses the layout, fonts and style of the Framer template in `site-export-1796637650455/` and the content from https://cltap.cy/.

## Files

| Path | What it is |
|---|---|
| `index.html` | Homepage: hero, about, at a glance, audience, outcomes, highlights, format, team, call to action |
| `enrol/index.html` | Enrol Now page with the expression-of-interest form |
| `assets/css/style.css` | All styling. The colours are set at the top as variables |
| `assets/js/main.js` | Mobile menu, scroll animations, form handling |
| `assets/fonts/` | Newsreader, Manrope and Inter, copied from the template |
| `assets/img/` | CLTAP photos (from cltap.cy) and template photos (hero, library, seminar) |
| `site-export-1796637650455/` | The original template, kept for reference. The website doesn't use it |

## Viewing

Open `index.html` in a browser. To publish, upload everything except `site-export-1796637650455/` to any static host, such as Netlify, Vercel, GitHub Pages or cPanel.

## Enrol form

The site has no server, so the form can't store submissions itself. By default, pressing Submit opens the visitor's email app with a message to info@cltap.cy that already has their details in it.

To receive submissions directly instead:

1. Create a free form at a service such as https://formspree.io.
2. Copy the form's endpoint URL.
3. In `enrol/index.html`, paste it into `data-endpoint=""` on the `<form>` tag.

## Changing colours

Edit the variables at the top of `assets/css/style.css`. For example, set `--navy` to `#0e2f2b` to bring back the template's original green.
