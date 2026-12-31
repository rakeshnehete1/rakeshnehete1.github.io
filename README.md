# Rakesh P. Nehete — Portfolio & Resume

Static GitHub Pages portfolio website and companion resume source for **Rakesh P. Nehete** (Principal DevOps Engineer), built with plain HTML5, CSS3, and vanilla ES6 JavaScript (zero build step, zero `node_modules`).

## Project Structure

```text
.
├── index.html                            # Single-page interactive portfolio
├── styles.css                            # Indigo -> Cyan design tokens, glassmorphism, responsive layout
├── script.js                             # Theme toggle, mobile nav, email obfuscation, counters, reveals, scrollspy
├── README.md                             # Customization & deployment guide
├── resume/
│   └── Rakesh_P_Nehete_Resume.tex        # LaTeX source (compile with pdflatex or Overleaf)
└── assets/
    ├── Rakesh_P_Nehete_Resume.pdf        # Companion 2-page A4 PDF linked from navbar & contact
    ├── avatar.svg                        # Circular RN monogram placeholder (swap with real photo)
    ├── og-image.png                      # 1200x630 Open Graph / Twitter preview card
    └── logos/
        ├── acl_digital.svg               # Monogram placeholder logos (swap with real PNG/SVG logos)
        ├── blazeclan.svg
        ├── ibm.svg
        ├── persistent.svg
        └── telegenisys.svg
```

## Theme & Design Details

- **Palette**: Indigo → Cyan (`#4f46e5` → `#06b6d4` light mode; `#6366f1` → `#22d3ee` dark mode) via CSS custom properties including `--accent-secondary`.
- **Light / Dark Mode**: Persisted in `localStorage`, defaulting to the user's `prefers-color-scheme`.
- **Accessibility & Polish**:
  - Class-based scroll reveals (`.visible` / `.revealed`) preserve CSS `:hover` lift animations.
  - `performance.now()` elapsed-time stat counters.
  - `@media (prefers-reduced-motion: reduce)` support in CSS and JS.
  - Bottom-of-page scrollspy handling so `#contact` highlights reliably.
  - Null-guarded DOM listeners and Escape-to-close mobile navigation drawer.

## Items to Customize Before Publishing

1. **LinkedIn Profile Link (`index.html` & `resume/Rakesh_P_Nehete_Resume.tex`)**: GitHub (`https://github.com/rakeshnehete1`) and GitHub Pages (`https://rakeshnehete1.github.io`) are already configured across `index.html`, Open Graph / Twitter tags, and the resume. Replace the remaining placeholder `#` LinkedIn link (marked with `data-placeholder="true"`) in `#contact` and `<footer>` once ready, and uncomment the LinkedIn line in the `.tex` header.
2. **Confirm Cost Savings Currency**: The source resume lists *"saved 14 Million/year customer cost"* without a currency symbol. This portfolio and resume intentionally display `14 million/year` / `14M/yr` with no currency symbol so nothing is fabricated — insert `$`, `£`, or `₹` in `index.html`, `resume/Rakesh_P_Nehete_Resume.tex`, and regenerate the PDF once confirmed.
3. **Verify Project / Role Details**:
   - ACL Digital lists project `Trillio` — confirm spelling (vs. `Trilio`) if appropriate.
   - ACL Digital lists two date segments (`April 2022 – April 2023` and `April 2023 – Present`) both titled *Principal DevOps Engineer* in the source PDF; combined here as `April 2022 to Present`.
   - Experience total is shown as `11+` years matching the source summary.
4. **Swap Profile Photo & Company Logos (optional)**:
   - Replace `assets/avatar.svg` with a square headshot (e.g., `assets/my_photo.jpg` or `.webp`, 500–1024px square, compressed under ~200 KB) and update `#profile-img`'s `src` in `index.html`.
   - Replace any SVG inside `assets/logos/` with real transparent PNG/SVG logos (matching the file extension to the real MIME type) and update the corresponding `<img>` `src`.
5. **Email Address (`script.js`)**: Update `user` and `domain` in `setEmailLinks()` if changing the obfuscated contact address (`rakeshnehete1@gmail.com`). Note: the phone number (`+91 9860723789`) is intentionally kept in the PDF/LaTeX resume only and omitted from public web HTML.

## Recompiling the LaTeX Resume PDF

The checked-in `assets/Rakesh_P_Nehete_Resume.pdf` was rendered via headless Chrome from a print stylesheet matching the LaTeX template because `pdflatex` was not installed in the generation environment. To compile directly from the LaTeX source:

```bash
pdflatex -output-directory=assets resume/Rakesh_P_Nehete_Resume.tex
pdflatex -output-directory=assets resume/Rakesh_P_Nehete_Resume.tex
rm -f assets/Rakesh_P_Nehete_Resume.aux assets/Rakesh_P_Nehete_Resume.log assets/Rakesh_P_Nehete_Resume.out
```

Alternatively, upload `resume/Rakesh_P_Nehete_Resume.tex` to Overleaf, compile with pdfLaTeX, and replace `assets/Rakesh_P_Nehete_Resume.pdf`.

## Local Preview & GitHub Pages Deployment

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` to verify light/dark mode, mobile drawer, counters, anchor links, and PDF download.

To deploy to **https://rakeshnehete1.github.io**, push this folder to the `main` branch of `rakeshnehete1/rakeshnehete1.github.io` on GitHub, then enable **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.
