# VMI Website – notes for Orbit

## Deviations from the Figma design (tokens, 2026-11-27)

1. **Responsive type scale:** Figma has no responsive sizes – the mobile frames reuse the desktop styles (e.g. H1 64px, which breaks words in the 382px mobile column: "consecte-tur"). Desktop uses the Figma sizes; smaller screens step down (px):

   | Style | Desktop (Figma) | ≤1366 | ≤1200 | ≤991 | ≤767 |
   | --- | --- | --- | --- | --- | --- |
   | H1 | 64 | 60 | 56 | 48 | 40 |
   | H2 | 48 | 44 | 40 | 36 | 32 |
   | H3 | 40 | 38 | 36 | 32 | 28 |
   | H4 | 32 | 30 | 28 | 26 | 24 |
   | H5 | 24 | 24 | 22 | 20 | 20 |
   | H6 | 20 | 20 | 18 | 18 | 18 |
   | Body LG | 20 | 20 | 18 | 18 | 18 |
   | Body | 16 | 16 | 16 | 16 | 16 |

   Line heights keep the Figma ratios (headings 1.25, body 1.5). Eyebrow stays 18px.
2. **Spacing on mobile** follows the Figma mobile frames (smaller gaps between sections and elements).
3. **Contrast (kept as Figma, below WCAG AA 4.5:1 for normal text):**
   - White text on the green button (#55A63A): 3.0:1.
   - Green text (#55A63A) on white, used by the green outline button, the white-to-olive button and eyebrows: 3.0:1 (headings H1/H2 are large text and pass the 3:1 large-text level).
   - White menu text on the light end of the nav gradient (#27AAE1): 2.65:1.
   - Search / form placeholder (#B1B1B1) on white: 2.1:1.
4. **Button variants:** only the 7 Figma variants are available (Solid Green, Solid Blue, Solid White, White to Olive, Green Outline, Blue Outline, White Outline). Each can show the arrow icon.
5. **Extra text styles:** Figma "Body LG" (20/30) and "Small" (12/15) are added as theme settings and the classes `.text-lg` / `.text-sm`. "Extra Small" (10px) is not added.
6. **Ignored:** the Inter "WF" (wireframe) text styles in the file.
7. **Not in the design, chosen by us:** drop-down link hover color Olive Shade 3 (#D5F291) on the blue panel; section padding presets S / M / L (M = 36px top and bottom on desktop, giving the 72px gap between sections in Figma; 28px on mobile for the 56px gap).

## Header / Footer / Base Module (2026-11-27)

1. **Links:** all header and footer buttons and links are placeholders (`#`) until the real URLs are confirmed by the client.
2. **Mobile menu:** Figma has no open mobile menu design. Built as a full-width blue panel (Sky Blue Shade 1) under the header with white links, dividers and accordions for sub-pages.
3. **Footer width:** Figma's footer content is 1760px wide (80px side margins on 1920); built on the site container (1440px max) like every other section.
4. **Footer decorative lines:** redrawn as three thin white curves (the Figma vectors could not be exported as SVG).
5. **Footer bottom bar:** Figma has no copyright or legal row; the module keeps the option but it is empty by default. Privacy Policy and Terms of Service are links in the first footer column, as in Figma.
6. **Drop-down feature card:** shown on desktop only (not in the mobile menu).
7. **Search on mobile:** an icon that opens the search results page; at the smallest width (360px) it moves to its own row.
8. **Eyebrow color:** Utility – Onscreen Action blue (#1073C0), as in the Base Content Modules; white on blue cards, Olive Shade 3 on dark cards.
