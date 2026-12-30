# JAB.DEV design spec

Source: the public repo `jose-codegourmet/portfolio-website-2026`, app `apps/jabdev`, commit `4869a9d` (22 Dec 2026), built and run locally. Values below replace the earlier "Proposed" placeholders. Motion is in `MOTION_SPEC.md`, values in `tokens.css`, renders in `reference/`.

## Identity
Dark only (every visitor gets the black theme). Near-black ground, warm off-white text, one lime signal colour, a 3D character and geometric icons.

## Colour
| Token | Hex | Use |
|---|---|---|
| bg | `#10110f` | page, text on lime |
| fg | `#f2f0e8` | text, solid buttons, light cards |
| signal | `#c7ff3e` | CTAs, active states, icons, loader |
| muted / line | `#9b9d95` / `#2e2f2b` | secondary text / borders |
| tile-a / tile-b | `#1a1b18` / `#232420` | tiles, media backgrounds |
| menu bg | `#0a0b09` | menu, dark stat sections |
| contact bg | `#0b0c0a` | footer contact block |
| violet / amber | `#b9a7ee` / `#ffc83d` | email accents only |
| loader limes | `#c9f943 #cff746 #d1f74d #cef345` | matched to each loader video |

## Fonts
| Family | Weights | Role | Source |
|---|---|---|---|
| General Sans | 500, 600, 700 | headings, wordmark, big numbers | Fontshare, ITF Free Font License |
| Quicksand | variable; body 500 | body, buttons, labels | Google Fonts |
| IBM Plex Mono | 400, 500 | case counter, facts labels, ring text | Google Fonts |

Body: 16px / 1.5, tracking -0.005em, antialiased.

## Type scale
Display headings are uppercase General Sans 600.

| Role | Size | Line | Tracking | At 1440px |
|---|---|---|---|---|
| Hero h1 | `clamp(2.4rem,5.6vw,6.6rem)` | .92 | -.04em | 80.6px |
| Section h2 | `clamp(3rem,8vw,8.5rem)` | .9 | -.04em | 115px |
| Statement | `clamp(2.4rem,7vw,8rem)` | .95 | -.045em | 101px |
| Page title | `clamp(4rem,15vw,15rem)` | .84 | -.06em | 216px |
| Menu link | `clamp(3rem,13.5vh,10.5rem)` | .9 | -.05em | by height |
| Contact heading | `clamp(2.6rem,5.6vw,5.6rem)` | 1 | -.05em | 80.6px |
| Email | `clamp(2.6rem,7.2vw,6.8rem)` | .98 | -.055em | 104px |
| Lede | `clamp(1.25rem,1.9vw,1.9rem)` | 1.42 | -.01em | 27.4px |

## Layout
- Max 1440px, 12 columns, 20px gap. Side padding 28px, 48px from 760px.
- Two 1px vertical "rails" (12% fg) inset 12px / 24px; section borders carry 11px plus marks at the rails, 50% opacity.
- Section padding `clamp(72px,10vw,140px)`.
- Breakpoints: 420, 600, 640, 760, 860, 960, 1100, 1180px. "Mobile behaviour" means `(max-width:860px), (hover:none) and (pointer:coarse)`.

## Shape
Pills 999px; tiles and card media 24px; capability card and panels 28px; rail cards 22px; hover preview 14px. Speech bubbles `22 22 22 5px`.

## Components
| Component | Spec |
|---|---|
| Buttons | Quicksand 600, 40px high (large 56px), 16px sides. Variants: solid (fg), signal (lime), ghost (8% fill), line (25% border) |
| Header | 52px avatar, `jab` + lime dot + lighter `dev`; lime CTA; two-bar menu button |
| Capability block | 2×3 tiles left, cream detail card right with character; active tile lime; skills as icon squares with tooltips |
| Project rails | two rows, cards `clamp(280px,30vw,480px)`, 4:3, edges faded 10% |
| Work grid | filter pills with counts; 3 / 2 / 1 columns |
| Case study | facts strip, 70vh hero, problem, solution cards (every 4th lime), tech, screenshots, next |
| Cursor bubble | cream, General Sans 600 1.05rem, -4° tilt |
| Icons | 16 custom geometric glyphs (burst, spark, ast, rays, clover, flower, pinwheel, sqcirc, circsq, dots, arcs, ddd, tri, orbit, globe, cross), lime with 2.5 stroke |

## Home order
Hero, wave marquee, pinned statement, about, stats, team names, capabilities, skills marquee, project rails and list, labs, contact and footer.

## Using this
The repo has no licence file, so this folder records values and behaviour, not its code or art. The character, icons, wordmark, copy and project images are the owner's; use your own.
