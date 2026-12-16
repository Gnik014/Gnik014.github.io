# Russel King Enriquez: website

Plain HTML, CSS and JavaScript. There is no build step.

- `index.html`: for business owners, with the contact form
- `ai-for-your-team.html`: the AI Strategy and Team Teaching packages
- `recruiters.html`: for recruiters
- `projects/`: project write-ups, in English only
- `assets/aureon/`: the homepage preview of the Aureon dashboard. Its numbers, `figures.js`, come from the Aureon project's `python/website.py`
- `assets/site.js`: Filipino text for the language switch, and the form
- `assets/field.js`: the animated character field
- `assets/site.css`: page styles; colours and fonts are in `assets/tokens.css`

To preview it, run `python -m http.server` in this folder and open http://localhost:8000.

The contact forms in `index.html` and `ai-for-your-team.html` send to the Google Apps Script web app in their `data-endpoint`. If its address changes, update both.

Designed with [Hallmark](https://github.com/Nutlope/hallmark) (MIT).
