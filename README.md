# solid-virtual-detached-scroll-repro

A small reproduction for `@solid-primitives/virtual` 1.1.2: the list is blank after its scroll
container is moved in the document, or removed and put back.

## Run it

```bash
npm install
npx vite
```

Open the address vite prints. The page has three buttons, two lines of text under them, and a
list of 1,000 rows of 30px in a 300px box.

1. Press **1. scroll to row 200**. The text reads `container scrollTop: 6000` and
   `rows drawn: row 199 to row 210`.
2. Press **2. move the list in the document**.

## What happens

The text reads:

```
container scrollTop: 0
rows drawn: row 199 to row 210
```

and the list area is empty. The browser set the container's position to 0 and sent no `scroll`
event, so the list still draws the rows for the old position. It stays empty until you scroll.

## What should happen

The list draws rows 0 to 10, the rows at the position its container is really at.

## The third button

**3. hide, shorten to 50 rows, show** hides the container with `display: none`, shortens the
list to 50 rows and shows it again. The list ends up right (rows 39 to 49). In Firefox 148 it has
no rows for one animation frame first; in Chromium 147 it does not.

## Seen with

`@solid-primitives/virtual` 1.1.2, `solid-js` 2.0.6, `@solidjs/web` 2.0.6, `vite` 8.4.5, in
Chromium 147 and Firefox 148 on Linux.
