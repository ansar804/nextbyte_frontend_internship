# Week 6 — Accessibility & Quality Checklist

## Accessibility Improvements
- [x] Added a "Skip to main content" link for keyboard users.
- [x] Used semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`).
- [x] Maintained proper heading hierarchy (`h1` -> `h2` -> `h3`) without skipping levels.
- [x] Added visible `:focus-visible` outlines for all links, buttons, and form inputs.
- [x] Connected every form input and textarea to a `<label>` element with `aria-describedby` and `aria-invalid` support.
- [x] Added `aria-expanded` and `aria-pressed` states on interactive buttons.

## Bug Fixes & Quality Checks
- [x] Prevented horizontal overflow on mobile and desktop using `box-sizing: border-box` and `overflow-x: hidden`.
- [x] Verified zero JavaScript console errors in browser DevTools.
- [x] Checked all internal anchor links (`#about`, `#projects`, `#contact`) and CSS/JS file paths.
- [x] Verified color contrast in both Light Mode and Dark Mode.
-