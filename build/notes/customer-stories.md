# Customer Stories Slider (customer-stories)
- Fields: Eyebrow, Heading, Description, Stories, Advanced, Style.
- Variants: none (one layout).
- CSS: build/css/customer-stories.css; no JS.
- Sample sections: 15-customer-stories.html.
- Written after the build session was cut off by the usage limit; the module agent did not leave its own notes.
- Open: compare against Figma (desktop 528:12382, mobile 532:12507) once the figma-unlimited plugin is connected; deviations not yet recorded.
- Field "name" renamed to "author_name" (HubSpot rejects a field named name).
- Figma check (2026-11-30): eyebrow→heading 32px (module-level), card image→text gap 72 with 48 right padding (419fr / 601fr), mobile card→nav 32. Figma 1920 frame shows the previous slide peeking at the left (loop); at ≤1440 viewports it is hidden by the gutter. Figma pagination dots are all solid green (no visible active state); we keep inactive at 40% opacity. Mobile name 28px (Figma 32, H3 mobile token).
