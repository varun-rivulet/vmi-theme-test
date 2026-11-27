# VMI Website – token proposal (for approval)

Source: Figma file "VMI Website for Dev" – page "Website Mock-ups for Dev": text styles and variables, the "Buttons and Nav" board, the Desktop Home and Mobile Home frames. Values marked **(read)** come straight from Figma; **(measured)** come from frame positions; **(proposed)** are not in the design and need your OK.

## Fonts
| Role | Value |
| --- | --- |
| Primary (headings) | Plus Jakarta Sans – Google **(read)** |
| Secondary (body, buttons, nav) | Plus Jakarta Sans – Google **(read)** |
| Adobe kit link in base.html | remove (not needed) |

Weights used: 400, 500, 700, 800.

## Type scale (px) – Desktop / ≤1366.98 / ≤1200.98 / ≤991.98 / ≤767.98
Desktop column **(read)**; smaller tiers **(proposed)** – the design has no mobile scale (mobile frames reuse the desktop 64px H1, which breaks words in a 382px column).
| Style | Sizes | Weight | Line height | Color |
| --- | --- | --- | --- | --- |
| H1 | 64 / 60 / 56 / 48 / 40 | 800 | 1.25 (80/64) | Primary green #55A63A |
| H2 | 48 / 44 / 40 / 36 / 32 | 800 | 1.25 | #55A63A |
| H3 | 40 / 38 / 36 / 32 / 28 | 700 | 1.25 | Text #54565A **(proposed)** |
| H4 | 32 / 30 / 28 / 26 / 24 | 700 | 1.25 | #54565A **(proposed)** |
| H5 | 24 / 24 / 22 / 20 / 20 | 700 | 1.25 | #54565A |
| H6 | 20 / 20 / 18 / 18 / 18 | 700 | 1.5 | #54565A (= "Body LG – Bold") |
| Body | 16 / 16 / 16 / 16 / 16 | 500 | 1.5 | #54565A |
| Eyebrow / small | 18, uppercase, letter spacing 2px | 800 | 1.25 | **(proposed)** Primary green |
| Links | — | 700 | — | #1073C0 |

Not mappable as a theme style: "Body LG" 20/30 (intro text – no Lead style in the theme), "Small" 12/15 and "Extra Small" 10/12.5 (the theme's small text uses the eyebrow size).

## Global colors (16 slots)
| Slot | Hex | Figma name |
| --- | --- | --- |
| Primary | #55A63A | Primary – Green |
| Text | #54565A | Primary – Text |
| Secondary | #1073C0 | Utility – Onscreen Action (CTA, links) |
| White | #FFFFFF | Primary – White |
| Page background | #FFFEFB | Background – Cool Blue |
| Heading | #55A63A | (H1/H2 color) |
| Dark | #1D7EA8 | Secondary – Sky Blue – Shade 1 (nav/footer gradient end) |
| Secondary tint (light) | #F4F9F1 | not in design **(proposed)** – light green for drop-down hover backgrounds |
| Secondary tint | #D9D8D6 | Framework – Grey 1 |
| Accent tint | #D5F291 | Secondary – Olive Green – Shade 3 |
| Primary tint | #A9E695 | Secondary – Forest Green – Shade 3 |
| Muted | #8F9397 | Framework – Grey 4 |
| Accent | #27AAE1 | Secondary – Sky Blue – Shade 2 (gradient start) |
| Primary dark | #377D1F | Secondary – Forest Green – Shade 1 |
| Highlight | #F47821 | Secondary – Burnt Orange – Shade 2 |
| Border | #D9D8D6 | Framework – Grey 1 |

Not in a slot (used per module where needed): the other secondary families (Fog Green, Red, Sunset Orange, Olive, Sea Blue, Night Blue, Yellow, Sky Blue S3) and Greys 2, 3, 5, 6, 7.

## Buttons (all **read**): Plus Jakarta Sans 700 16/20, pill radius 90, padding 12 / 20 / 14 / 20 (mobile same), border 2, arrow icon 16px with 10px gap
| Theme variant | Figma button | Default | Hover |
| --- | --- | --- | --- |
| Primary | Solid Green | #55A63A bg, white text | white bg, green border + text |
| Secondary | Solid Blue | #1073C0 bg, white text | white bg, blue border + text |
| White | Solid White to Outline | white bg, #54565A text | transparent, white border + text |
| Accent | White to Olive Green S3 | white bg, green text | #D5F291 bg, #54565A text |
| Primary outline | Green Outline | white bg, green border + text | green bg, white text |
| Secondary outline | Blue Outline | white bg, blue border + text | blue bg, white text |
| White outline | White Outline | transparent, white border + text | white bg, #54565A text |
| Dark / Dark outline | not in design | kept with Dark #1D7EA8 **(proposed)** | |

## Spacing **(measured)** – design spacing variables are 16 / 24 / 32 / 40 / 48 / 56 / 72
| Token | Value |
| --- | --- |
| Max content width | 1440 |
| Gutter | 24 at every tier (mobile 430 frame, 382 content) |
| Gap between sections | 72 desktop, 56 mobile |
| Section padding M (top/bottom each) | 36 / 36 / 32 / 32 / 28 → gives the 72 / 56 gaps **(proposed split)** |
| Section padding S | 24 / 24 / 20 / 20 / 16 **(proposed)** |
| Section padding L | 72 / 64 / 56 / 48 / 40 **(proposed)** |
| Eyebrow → heading | 16 **(proposed)** |
| Heading → content | 32 |
| Content → button | 48 |
| Paragraph spacing | 24 |
| Grid gap | 32 |
| Button gap | 24 |
| Card radius | 8 |
| Image radius | 8 **(proposed)** |

## Header / footer / forms
- Header: logo row (logo, two Primary buttons, search field) above an 80px menu bar with a gradient #27AAE1 → #1D7EA8, radius 8, shadow 0 2 8 rgba(99,99,99,.2), white 16px bold items, a White outline "Get In Touch" button; mega panel in the same blue with a featured card. Needs header module work (gradient bar, utility buttons, search, featured card) – not just settings.
- Footer: same blue gradient, white text, newsletter form, two link columns, collapsible menu column, White outline button. Footer background setting is a single color → gradient needs a module change.
- Forms / search: white field, 2px #55A63A border, radius 6, placeholder #B1B1B1, labels bold.

## Contrast (WCAG AA needs 4.5:1 for normal text, 3:1 for large text)
| Pair | Ratio | Result |
| --- | --- | --- |
| White on green button (#55A63A) | 3.04 | **fails** for 16px text |
| Green text on white / page bg | 3.0 | OK for H1/H2 (large), **fails** for green outline button text and eyebrows |
| White on blue #1073C0 | 4.96 | pass |
| White nav text on gradient start #27AAE1 | 2.65 | **fails** |
| White on #1D7EA8 | 4.56 | pass |
| Body #54565A on page bg | 7.29 | pass |
| Placeholder #B1B1B1 on white | 2.14 | **fails** (placeholder is not required to pass, but is hard to read) |
