# game-manuals

A local shelf of old game manuals, styled like a DOS game setup screen. Catalog only for now: each entry has its facts and notes, and no scans are stored.

## Run it

```bash
python3 -m http.server 4251 --directory /Users/sienaguerrero/Github/game-manuals
```

Then open http://localhost:4251. The page loads its data with `fetch`, so it needs a server and will not work from a `file://` address.

To have the page update each time you save HTML, CSS or JavaScript, use Vite instead. It needs Node, and a connection the first time; after that, add `--offline` after `npx` to run it without one.

```bash
npx vite@8 /Users/sienaguerrero/Github/game-manuals --port 4251
```

## Add a manual

Append an object to `data/manuals.json`:

| Field | Meaning |
| --- | --- |
| `id` | Unique slug: title, edition, year |
| `file` | The 8.3 name shown at the prompt, such as `ONI.TXT` |
| `title`, `edition`, `platform`, `year`, `developer`, `publisher` | Shown in the detail window |
| `pages` | Page count, or `null` until counted |
| `scan` | `null` until a scan exists |
| `facts` | Where the facts came from, such as `checked against the physical manual` |
| `notes` | Anything worth remembering about this printing |

## Not built yet

- Scan storage and a page reader. `scans/` is gitignored so page images stay off any remote.

## Font

The text is set in IBM VGA 8x16 from The Ultimate Oldschool PC Font Pack v2.2 by VileR (https://int10h.org/oldschool-pc-fonts/), licensed CC BY-SA 4.0. The license text is in `fonts/LICENSE.TXT`. The font is drawn on a 16px grid, so sizes stay at multiples of 16px.
