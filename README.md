# BS STEEL TRADERS LLP website

Static site built with [Astro](https://astro.build). No server or database.

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # output in dist/

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, email, address, GSTIN, map, domain | `src/data/site.ts` |
| Steel grades: add, edit or remove | `src/data/grades.ts` |
| Homepage text | `src/pages/index.astro` |
| Layout of every grade page | `src/pages/grades/[slug].astro` |
| Colours and type | `src/styles/global.css` |
| Photos | `src/assets/photos/` |

## Stock photos

Free Pexels photos. Replace a file to change the picture, or delete it to hide the picture:

- `stock-bandsaw.jpg`: https://www.pexels.com/photo/industrial-metal-cutting-machine-in-operation-36522038/
- `stock-gears.jpg`: https://www.pexels.com/photo/close-up-view-of-auto-mechanical-gears-7568428/

## Cloudflare

Build command `npm run build`, deploy command `npx wrangler deploy`. Settings are in `wrangler.jsonc`.

## At launch

In `src/data/site.ts`, check the contact details, set `url` to the real domain and set `live` to `true`.
Until then the site asks search engines not to list it.
