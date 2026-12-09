# Centium Health - Brand Notes (from logo folder)

Logo folder: src/assets/images/logo-centium-health/

## Logo
- Mark: a circle of dots (a "sunburst"). Big dark teal dots outside, smaller sage and soft teal dots in the middle, one gold dot in the center.
- Wordmark: CENTIUM / HEALTH in wide-spaced capitals (geometric sans).
- Tagline: "Inspired by One Hundred, Committed to You." (gray, with "You." in gold)
- Versions: on top (stacked), on left (horizontal), icon only; with and without tagline; full color, teal, white, black and white. Backgrounds: teal, green, gold, black.
- Formats: .png, .jpg, .ai, .eps (no SVG yet)

## Colors (read from the files)
| Name | Hex | Use |
|---|---|---|
| Deep teal | #00525C | Main brand color, text, buttons |
| Soft teal | #4A9296 | Support color |
| Sage | #9CA473 | Support color, calm backgrounds |
| Gold | #D9B25A | Small accents only |
| Gray (tagline) | #989898 | Small text |
| Brand green | #006834 | Alternate logo background |
| Bright gold | #E4B804 | Alternate logo background |

## Notes
- Logo already has teal + gold + sage, so we do not need new colors. This fits "calm, premium, warm".
- Suggest: deep teal as main, warm white background, gold only as a small accent, sage and soft teal for soft sections.
- Use the white logo on teal sections and the full color logo on light sections.
- Need SVG versions for the website (sharp at any size). Can be made from the .ai or .eps files.
- "One Hundred" in the tagline is part of the story. Ask client what it means (100 years? 100 patients?) for the About page.

## Typography (from the logo)
- Logo font (from the designer's font options sheet): **Galano Grotesque** (the winning design). It is a paid font.
- Font options shown by the designer: A Montserrat, B Poppins, C Raleway.
- Website choice for now: **Montserrat** (option A). It is free and the closest to Galano Grotesque. If the client buys a web license for Galano Grotesque, we swap it in (font stack in global.css is ready).
- Old note: closest free match: **Montserrat** (wide, round, geometric letters like the logo wordmark and tagline). Checked against Outfit, Urbanist, Jost, Figtree, Red Hat Display, Lexend and Plus Jakarta Sans.
- Use one family for the whole site: Montserrat 300 / 400 / 500 / 600.
- Style rules (from the logo):
  - Small headings and labels: UPPERCASE, medium weight, wide letter spacing (like CENTIUM HEALTH).
  - Big headings: light or regular weight, normal case, calm and airy.
  - Body text: regular 400, gray-teal tone, generous line height.
  - Highlight word in gold, like "You." in the tagline.
- Tailwind: font-heading and font-body both point to Montserrat.

- Client has a license for Galano Grotesque. Font files go in public/fonts/galano/. Montserrat stays as the backup font.

## Design rules (from the client / team)
- Images always have slightly rounded corners, never sharp edges. In code use the `rounded-image` class (14px, set in global.css as --radius-image). Full-screen background photos (like the hero) are the only exception.
