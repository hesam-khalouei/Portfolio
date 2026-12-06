# Applying the portfolio unification update

Copy the files in this folder into the matching paths in the existing Portfolio project, replacing files when prompted. This is an individual-file update, not a ZIP archive.

Then, from the Portfolio project root on macOS, run:

```bash
bash /path/to/remove-slide-css-imports.sh
```

This removes the duplicate per-slide CSS imports from `src/slides/Slide*.jsx`. All 21 slide stylesheets are then loaded once from `src/styles/global.css`, followed by the central unification rules.

New files:
- `src/design-system/unification.css`
- `src/components/ProjectCard.jsx`
- `06-DESIGN-SYSTEM.md`
- `07-IMPLEMENTATION-AUDIT.md`
- `08-SLIDE-MAP.md`

After copying and running the script, run `npm install` if dependencies are not installed, then `npm run build`. Visually check the deck at desktop, tablet, and mobile widths.

Four selected-project images are referenced but absent from the uploaded archive:
- `/images/selected/bimeh-dey.png`
- `/images/selected/municipality-dashboard.png`
- `/images/selected/bonyad-vokala.png`
- `/images/selected/hodhod.png`
