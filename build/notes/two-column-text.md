# Two Column Text (two-column-text)
- Fields: Eyebrow, Heading, Columns, Buttons, Advanced, Style.
- Variants: style.card.container: none / light / dark / green (default none).
- CSS: build/css/two-column-text.css; no JS.
- Sample sections: 02 plain, 03 light, 04 dark (Figma 528:12387–12389).
- Written after the build session was cut off by the usage limit; the module agent did not leave its own notes.
- Open: compare against Figma (desktop 528:12382, mobile 532:12507) once the figma-unlimited plugin is connected; deviations not yet recorded.
- Figma check 2026-11-30: button gap 40 -> 32 (Figma plain and dark); light card keeps 40 after the divider and before the button (Figma light variant uses 40 on desktop and mobile). Eyebrow is 27px tall vs Figma 23 (shared .section-eyebrow inherits --lh-body 1.5; line-height 1.25 in the shared Base rule fixes it, tested: divider 199, columns 232.5). In the light/dark cards the 676px columns wrap to 5 lines at a 1488 viewport (Figma 6); at 1440 (652px) they wrap to 6.
- QA report fixes (2026-12-01): subheadings are <h3 class="h5"> (H3 for heading order, H5 look) in the sample content.
