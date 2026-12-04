# Portfolio · Vitor Santos

🇧🇷 [Leia em português](README.md)

Personal site of **Vitor Santos, front-end developer** (React, TypeScript and SAP UI5), published at
**https://vitorsilva-dev.github.io/?lang=en** (Portuguese: **https://vitorsilva-dev.github.io/?lang=pt**).

Built with plain HTML, CSS and JavaScript: no build step, no dependencies, just static files on GitHub Pages.

## What's in it

- **Interactive flow at the top**: the steps Screen → Service → Integration → Data, with the screen highlighted
  (my main focus). An "order" travels through the flow on load, and each step opens a panel describing what I do there
- **Work**: the published projects, each with a spec sheet, demo and source code
- **Experience, education and contact**
- **English and Portuguese**, with a PT/EN switch at the top
- Light/dark theme, responsive down to 375px, visible focus, a "Skip to content" link and animation that respects
  `prefers-reduced-motion`

## Structure

| File         | Purpose                                                                   |
|--------------|---------------------------------------------------------------------------|
| `data.js`    | All content in **Portuguese** (name, flow, projects, experience, contacts) |
| `data.en.js` | The same content in **English**, with the same structure                  |
| `index.html` | Section structure; detects the language before the page paints            |
| `script.js`  | Renders the content, the interactive flow, the theme and the fixed UI texts in both languages |
| `style.css`  | Look and feel (tokens, light/dark theme, responsive)                       |
| `DESIGN.md`  | Visual direction: colors, typography and accessibility rules (in Portuguese) |

## Languages

The language comes from `?lang=pt` or `?lang=en` in the URL; otherwise from the last choice saved in the browser and,
finally, from the browser language (Portuguese for Portuguese browsers, English for everyone else). The demo links in
the English version open each app in English.

To change a text, edit the same field in both `data.js` and `data.en.js`.

### Main fields

- `fluxo.camadas`: the four steps at the top; `foco: true` marks the main one
- `projetos`: the project list. `status: "pronto"` shows the links; `"em construção"` shows an "in progress" note
  and hides the links. Leave `demo` empty when a project has no live demo
- `apoioIA`: the note saying the projects were built with Claude's support and reviewed by me

## Run locally

```bash
python -m http.server 5500
```

Then open http://localhost:5500 (or use the VS Code *Live Server* extension).

## Publish

The repository is named `VitorSilva-dev.github.io`, so GitHub Pages publishes it at the domain root from the `main`
branch. To update:

```bash
git add -A
git commit -m "Update portfolio"
git push
```

The site updates a minute or two later.

## How it was built

Developed with the support of Claude (Anthropic's AI assistant), reviewed and approved by me.
