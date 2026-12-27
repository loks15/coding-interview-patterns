# Contributing

Thank you for helping. Fixes to mistakes in the text, diagrams or templates are always welcome, as are suggestions for new patterns: [open an issue](../../issues) first if you are planning something large.

## Before you start

You need Node.js 20 or later and Python 3. There is nothing to install: the scripts use only Node.js itself.

```bash
npm run check   # run every template and check the generated files and links
npm run build   # regenerate diagrams and README sections after a change
```

`npm run check` also runs on every pull request, so a change that fails it cannot be merged.

## How the files fit together

`data/patterns.json` is the single list of groups, patterns and practice problems. `npm run build` reads it and writes everything that would otherwise have to be kept in step by hand:

| Generated | From |
| --- | --- |
| `patterns/<group>/<pattern>/diagram.svg` | that folder's `diagram.mjs` |
| The block between `<!-- generated:pattern -->` markers in each pattern's `README.md` | the two template files and the pattern's problems in the data |
| `patterns/<group>/README.md` (the whole file) | the data and the diagrams |
| The `summary`, `gallery` and `big-o` blocks in the root `README.md` | the data |
| `assets/banner.svg` (pattern and problem counts) and `assets/pattern-picker.svg` | the data |

Never edit a generated block or file by hand: the next build overwrites it, and `npm run check` fails until you rebuild. Everything outside the markers is written by hand.

## Fixing a template

Edit `<pattern>.js` or `<pattern>.py`, keep the two in step, then run `npm run build` so the README shows the new code. Each template ends with at least one checked line:

```js
console.log(maxWindowSum([2, 1, 5, 1, 3, 2], 3)); // 9
```

```python
print(max_window_sum([2, 1, 5, 1, 3, 2], 3))  # 9
```

The check runs the call and compares it with the value after the comment, so that value must be a literal (a number, string, list, `true`/`True`, `null`/`None`). Python lines need exactly two spaces before the `#`.

## Adding a pattern

1. Add the pattern to its group in `data/patterns.json`, with a `slug` (also its folder name, and its page at `readmedaily.com/patterns/<slug>/`), `title`, `signal` (one line for the pattern picker), `time`, `space`, `needs`, and at least one easy, one medium and one hard problem. A new group needs an `id`, `title` and `summary`.
2. Create `patterns/<group>/<slug>/` with:
   - `README.md`: a `# Title`, the diagram image, a **Use it when** paragraph, a **Cost:** line, then an empty generated block:

     ```markdown
     <!-- generated:pattern -->
     <!-- /generated:pattern -->
     ```

   - `diagram.mjs`: copy one from a similar pattern. It exports a `draw(data)` function that returns an SVG string built with the helpers in `scripts/lib/svg.mjs`, ending with `card(W, height, title, subtitle, body, slug)`.
   - `<slug>.js` and `<slug_with_underscores>.py`: the templates, each starting with the same two-line header comment as the others.
3. Run `npm run build`, open the new `diagram.svg` to check nothing overlaps, then run `npm run check`.
4. If the pattern or problem count changed, run `npm run preview-image` (it needs `npm install --no-save sharp` once) and upload `assets/social-preview.png` under **Settings → General → Social preview**.

## Writing style

- Original wording only: do not copy text or examples from other sites or books.
- Plain language and British spelling (behaviour, colour, practise as a verb).
- Keep templates short, the core idea only, with readable names and no clever tricks.
- Diagrams use the colours in `scripts/lib/svg.mjs`: blue for the current focus, amber for the item being compared, green for the answer and red for what is discarded.
