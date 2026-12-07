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

Submissions go to Formspree (endpoint `https://formspree.io/f/xqpbkrdv`), which emails each one to info@cltap.cy. Replying to that email replies to the applicant. To change where submissions go, change the address in your Formspree dashboard. To use a different form, change `action` and `data-endpoint` on the `<form>` tag in `enrol/index.html`.

## Deploying

The GitHub repository is connected to Vercel. Pushing to `main` updates https://cltap.cy automatically.

## Changing colours

Edit the variables at the top of `assets/css/style.css`. For example, set `--navy` to `#0e2f2b` to bring back the template's original green.
