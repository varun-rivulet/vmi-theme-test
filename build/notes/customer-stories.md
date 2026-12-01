# Customer Stories Slider (customer-stories)
- Fields: Eyebrow, Heading, Description, Stories (photo, card color tan/green/blue, service area, author_name, organization, story, link), Advanced, Style (incl. card colors).
- Variants: none (one layout). CSS: build/css/customer-stories.css; no module JS.
- Slider: Swiper via initSliders with the opt-in `data-slider-peek` (build/main.base.js): slidesPerView 'auto', slide width from CSS, slidesOffsetBefore/After = `--slider-peek-offset` (container left edge), loop keeps a slide on both sides (Swiper prepends slides when offsets are set). The swiper sits outside `.container` (full section width); the nav is in its own `.container`.
- initSliders now resolves a `--grid-gap` that is a calc() (module sets it to `--space-lg`, 48px) with a probe element; before, calc() parsed to 0 and the cards touched. Plain px values (other sliders) take the old path.
- Figma check (2026-11-30, 1920/1440/390): active card 1164 wide at the container's left edge, previous card peeks 192px, next 468px, gap 48; card radius 16 (2 × card radius), shadow --shadow-md, paragraph gap 16, eyebrow/name/body gaps 24, image→text 72; mobile: one full-width card (no peek), name 32px (--fs-h2 mobile), shape 138% wide; nav 16px arrow→dot.
- Deviations: header→cards 56px (Figma 59, token-based); card right padding 48 (Figma 52). Figma dots are all solid; we keep an active state (inactive 40%). At 1440 and narrower the previous card is off-screen (gap 48 > gutter 24), as in the Figma geometry.
- Global (not this module): Figma mobile H2 ≈ 48px, theme H2 mobile token is 32.
- Add at least 4 stories so the loop shows a card on both sides.
- QA report fixes (2026-12-01): story card eyebrow line-height 1.25 (22.5px) like every other eyebrow.
