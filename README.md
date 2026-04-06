# PEE18 — Practice examinations

Static **HTML / CSS / JavaScript** exam pages. No build step or server required.

## Contents

| File | Description |
|------|-------------|
| `index.html` | Fundamentals practice exam |
| `practice-exam-*.html` | Additional topic exams (each pairs with an `exam-pee18-*.js` file) |
| `styles.css` | Shared layout (same family as the ACEE12 exam set) |

## Run locally

Open `index.html` in a browser. Keep assets in the **same folder** so relative paths work.

## Adding an exam

1. Copy an existing pair (e.g. `practice-exam-plant-capacity-rates.html` and `exam-pee18-plant-capacity.js`) to new names.
2. In the new HTML, point the `<script>` tag at the new JS file.
3. Edit the data arrays in the JS file (`MC_QUESTIONS`, `MC_ANSWERS`, identification blocks, enumeration prompts, etc.).
4. Add a footer or hub link to the new page from `index.html` or other exam pages.

## Related project

[Sibling folder: ACEE12 Midterm & topic exams](../ACEE%2012%20MIDTERM%20EXAM/)

## License

See [LICENSE](LICENSE) (MIT).
