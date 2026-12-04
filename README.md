# AI Risk on the Record

What eighteen influential people in AI have said about the risk to humanity, with a source for every line.

The site is static and needs no build step: `index.html`, `styles.css`, `app.js`, and `data.js`, which holds every person, statement and source.

## Who is included

- **Scientists:** the ten most-cited researchers on Google Scholar who list machine learning as a field, as ranked by the Scholar-ML-1000 study in June 2026. Six of them have no public statement on extinction risk that a search turned up, and the page shows them as "No public statement found".
- **Company leaders:** the heads of OpenAI, Anthropic, Google DeepMind, xAI and Microsoft AI, DeepMind co-founder Shane Legg, and the chief executives of Google and Microsoft. The leaders were chosen by hand.

## What is on the page

- A spectrum of the eighteen in four groups: warn of serious risk, see it differently, say the fear is overblown, no public statement found
- The ten most-cited scientists as a bar chart, coloured by where they stand
- Stated odds, and who supports slowing AI development
- One card per person: their position, a timeline of dated statements, and the full sourced record

## Adding photos

The page shows initials by default. To show a photo, add a square image to `faces/` named by the person's id (for example `faces/yb.jpg` for Yoshua Bengio), then list it in `PHOTOS` near the top of `data.js`:

```js
const PHOTOS = { yb: "faces/yb.jpg", gh: "faces/gh.jpg" };
```

Use only photos you have the right to publish, such as ones with an open licence or supplied by the person's office. Ids are in `data.js`.

## How to read it

The groups, one-line positions and tallies are a reading of the public record. None of these people described themselves this way. Most 2026 items link to news coverage of an interview or essay, so wording may differ from the original. Check the linked source before quoting anyone.

The page was compiled by Claude, an AI model made by Anthropic. Anthropic's chief executive is one of the people profiled.

Statements checked 4 December 2026.

## Publishing

Served with GitHub Pages from the `main` branch, root folder.
