# Fikri Ahmadi, work journey

A one-page Next.js site, exported as static files and hosted free on GitHub Pages.

## Put it online

1. On GitHub, create a public repository named `<your-username>.github.io` (for example `fikrius.github.io`). Leave it empty.
2. In that repository open Settings, then Pages, and set Source to **GitHub Actions**.
3. From this folder, run:

   ```sh
   git init -b main
   git add .
   git commit -m "Work journey site"
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```

The Actions tab shows the deploy. When it finishes, the site is at `https://<your-username>.github.io`.
Every later push to `main` publishes again.

Any other repository name works too: the site then lives at `https://<your-username>.github.io/<repository>/`,
and the workflow sets the path for you.

## Work on it

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to ./out
```

## Change it

| What | Where |
| --- | --- |
| Every sentence, in English and Indonesian | `lib/copy.ts` |
| Links, toolkit, books, courses | `lib/content.ts` |
| Order and structure of the chapters | `components/Journey.tsx` |
| CV | edit `cv/cv.html`, open it in Chrome, print to `public/Fikri-Ahmadi-CV.pdf` |
| Threads, dyes, and which tools belong to which job | `lib/threads.ts` |
| Pictures | `app/photos/` (cut-outs are WebP with a transparent background) |
| Colours, type, spacing, transition speed | top of `app/globals.css` |

To add a job: add its state to `lib/threads.ts`, then add a `<section data-cloth="...">` in `Journey.tsx`.

## How the transition works

The cloth is one fixed element. When a chapter reaches the middle of the screen, an `IntersectionObserver` changes
the state and each thread moves to its new place with a CSS `transform` transition. There is no animation library.
With "reduce motion" turned on, the cloth changes at once.

The typeface is Mona Sans by GitHub, under the licence in `app/mona-sans-LICENSE.txt`.

To open the site in Indonesian, link to it with `?lang=id`.

## Security

`npm run build` also runs `scripts/csp.mjs`, which writes a Content-Security-Policy into every page: only this site's own
scripts, styles, fonts and images load. If you embed something from another site, such as a video, allow it there first.
