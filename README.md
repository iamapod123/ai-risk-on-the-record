# AI Risk on the Record

What eleven influential people in AI have said about the risk to humanity, with a source for every line.

The site is static and needs no build step: `index.html`, `styles.css`, `app.js`, and `data.js`, which holds every person, statement and source.

## Who is included

- **Scientists:** every AI researcher among the 50 most-cited scientists alive, across all fields, who has said something in public about the risk: Bengio, Hinton, Sutskever and LeCun. The ranking is the AD Scientific Index (Google Scholar citations), read 4 December 2026.
- **Company leaders:** the chief executive of every company graded in the Future of Life Institute's AI Safety Index (Summer 2026) who has said something in public about the risk: Amodei, Altman, Hassabis, Musk, Zuckerberg, Zhang Peng and Mensch. Eddie Wu (Alibaba Cloud) and Liang Wenfeng (DeepSeek) have no public statement on the risk that turned up, so they are not profiled.

## What is on the page

- A spectrum of the eleven, from least to most alarmed
- The most-cited scientists alive across all fields, with the AI researchers coloured by where they stand
- Stated odds, and who supports slowing AI development
- One card per person: their position, a timeline of dated statements, and the full sourced record

## Adding photos

The page shows initials by default. To show a photo, add a square image to `faces/` named by the person's id (for example `faces/yb.jpg` for Yoshua Bengio), then list it in `PHOTOS` near the top of `data.js`:

```js
const PHOTOS = { yb: "faces/yb.jpg", gh: "faces/gh.jpg" };
```

Use only photos you have the right to publish, such as ones with an open licence or supplied by the person's office. Ids are in `data.js`.

People in the most-cited chart who are not profiled use the `pic` id in `CITED`: `aj` Ahmedin Jemal, `cm` Christopher Murray, `rr` Richard M. Ryan, `ji` John Ioannidis, `mo` Ali Mokdad, `gg` Gordon Guyatt (He and Girshick already use `kh` and `rg`). Add each photo's credit to `faces/CREDITS.md` and to the photo credits on the page.

## How to read it

The groups, one-line positions and tallies are a reading of the public record. None of these people described themselves this way. Most 2026 items link to news coverage of an interview or essay, so wording may differ from the original. Check the linked source before quoting anyone.

The page was compiled by Claude, an AI model made by Anthropic. Anthropic's chief executive is one of the people profiled.

Statements checked 8 December 2026.

## Publishing

Served with GitHub Pages from the `main` branch, root folder.
