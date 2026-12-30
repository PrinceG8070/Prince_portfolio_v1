# Motion and behaviour

Libraries: GSAP 3.15 + ScrollTrigger, Motion 12, Lenis 1.3 (`lerp .1`), Rive 4.41, Embla 8.6. Easing names are defined in `tokens.css`.

## A. Click: things that travel

### A1. Header avatar → big face popup
| Part | From → to | Time / easing |
|---|---|---|
| Lime circle | avatar centre and size → screen centre, `min(78vmin,680px)` | .7s morph |
| Backdrop `rgba(8,9,7,.78)` + 10px blur | 0 → 1 | .45s ease |
| Bubble "greeting" | scale .6, clear → scale 1, -3° | .5s spring, delay .45s |
| Close button / hint | fade in | .4s, delay .4s / .6s |

- Formula: `x = avatarCx - innerWidth/2`, `y = avatarCy - innerHeight/2`, `scale = avatarWidth / circleWidth`; then transition to none.
- Close (button, backdrop, Esc): reverses into the avatar; removed at 650ms; focus returns.
- **Measured quirk:** the first open in a session grows from the screen centre (about 68px), not from the avatar. Later opens travel from the avatar. To always travel, size with `offsetWidth` and set the start values with the transition off.
- Pointer tilt: `mx,my` = offset from circle centre / width, clamped ±1, smoothed 0.12 per frame. rotateY `mx*16°`, rotateX `-my*11°`, rotate `mx*3°`, move `mx*14px, my*8px`, shadow x `-mx*18px`, highlight at `50+mx*30%, 40+my*30%`. Perspective 900px, image scale 1.14, origin 50% 92%.
- Click the face: new random line (never a repeat), matching expression crossfades .18s, squash `1 → 1.08×.9 → .96×1.06 → 1` over .6s spring, bubble pops from .85 (.45s), 9 particles fly 70–160px, rotate 160°, shrink to .2 over .8s `cubic-bezier(.2,.8,.3,1)`; every third is a white star.

### A2. "Let's build it" → lime burst → loader → page
1. Circle clip grows from the button (radius = half its longer side) to the farthest corner + 40px: 620ms morph.
2. Loader appears underneath; burst fades 260ms.

Only the header and menu CTAs do this.

### A3. Any internal link
Loader fades in .35s; route changes at 380ms; screen held at least 1100ms from the click; fades out .7s. First load holds at least 1400ms and until `load`. Back/forward covers instantly. Loader = one of 4 looping character videos (never the same twice running), wordmark and a 3px bar starting at 8%, creeping `p += (0.9-p)*0.035` per frame, then 100%.

### A4. Menu
| Part | Motion |
|---|---|
| Panel | `clip-path: inset(0 0 100% 0)` → `inset(0)`, .7s ease |
| Two bars (4px) | cross to ±45°, .5s ease |
| Links | rise from 105%, .8s ease, delays 0/.05/.1/.15/.2s |
| Link position | random left indent each open, up to `min(16vw,260px)`, .7s glide |
| Link hover | each letter rolls up 1em to a lime copy, .5s `cubic-bezier(.65,0,.35,1)`, +22ms per letter; icon scale 1.3, -25°; spin 16s → 1.6s; big face shifts -1.5% |
| Big face | enters from 30% down, .9s glide, delay .15s |

Big face (Rive, desktop): pupils follow the cursor (±22 × ±12), head tilts ±3°, smoothing .14; blink 190ms every 2.5–6s. Esc closes; Tab is trapped.

### A5. Other clicks and hovers
- **Capability tile** (hover on desktop, tap on touch): card enters .45s from 12px; character .7s from 40px, scale .96, then floats -10px every 5s. Tiles first pop in with a spring (stiffness 420, damping 17, mass .9, stagger .09s).
- **Cards:** image 1 → 1.04 over ~1.2s; round lime button scale .4 → 1 (.45s spring); overlay fades .4s, lines rise 16px (.55s), title letters rise 28ms apart.
- **Project list:** 300px preview follows the cursor (smoothing .18, offset +28,-110px).
- **Inquiry:** 4 steps, each enters .5s from 18px; the last opens the visitor's email app. Nothing is sent by the site.
- **Screenshot viewer:** Embla duration 28, arrow keys; slide enters .6s; side slides .28 opacity, scale .92.
- **Falling characters:** hovering their actual pixels shows a cursor bubble; click opens About or the dog's story.
- Avatar hover -10°, scale 1.08 (.5s). Hero button arrows rotate 135° (.45s). Social icons lift 3px and turn lime. Header CTA pulses a lime ring every 2.2s.

## B. On load
- Headline lines: from `.25em` down and clipped → in place, .9s ease, delays 0/.07/.14s.
- Characters drop in 1.5s `cubic-bezier(.2,.7,.25,1)`, delay .15s: from -120vh, -14°; 62% +5%, 4°; 78% -3%, -2°; rest. Then bob **-8px** every 7s (the code also declares -22px with rotation, but a later same-named rule wins).
- Last headline word changes every 1.6s (.25s, slide and 6px blur, width animates): developer, designer, builder, engineer, visionary.
- Text ring turns 14°/s, 90°/s on hover.

## C. On scroll
- **Header** after 24px: floating glass capsule up to 1180px (blur 18px, saturate 1.5), .55s glide; avatar scale .86.
- **Characters:** scrubbed over the whole page (scrub .8). Person moves up `height - 0.9vh`; dog moves 1.9× that plus 0.4vh and rotates -38°. Pointer parallax: person -28/-18px (1.2s), dog -46/-30px (.9s).
- **Reveals:** 28px rise + fade, .8s; headings wipe up from a mask, 1s; groups stagger .07s. Trigger 15% above the bottom; they replay.
- **Parallax:** `±speed*400px` (titles .05, side text -.08).
- **Hero exit:** hero and characters fade to black (smoothstep) as the wave reaches mid-screen.
- **Wave:** text on a sine path, amplitude .75 × font, wavelength `max(420, width/2.2)`, speed `1.4 × font` px/s.
- **Marquee boost:** speed × `(1 + boost)`; boost eases .12 toward `min(14, scrollPxPerMs*9)`.
- **Project rails:** auto-scroll .9 and .8 (reverse); pause on hover/focus; draggable. Skills row 1.1.
- **Team names:** every 3.2s, slots swap 140ms apart (blur 8px, ±12px, .45s).
- **Headings:** every .7s one visible letter becomes an icon for .56s.
- **Email underline:** draws in 1s, second line .35s later.
- **Case hero:** image drifts -9% → 9%.

## D. Pinned statement (desktop)
Pinned for 5.5 screen heights (5 under 760px), scrub 1. The first two words start huge and centred; their letters rise (.55s, .045s apart). "Big" words appear up to 3.6× at centre, then settle into the sentence (.9s power3.inOut) while others dim to 16%.

| Timeline | Words (counted without icons) / icon | Action |
|---|---|---|
| 0.2 | 1–2 | settle |
| 0.6 | first icon | spins 90°, floods screen lime |
| 2.1 | 3–5 | big |
| 4.1 | 6 | big |
| 6.1 | 7–8 | slide from left |
| 7.3 | 9–10 | slide from right |
| 8.6 | second icon | floods dark |
| 10.1 | 11–12 | big |
| 12.1 | third icon | floods lime |
| 13.6 | 13–14 | slide from left |
| 14.8 | 15 | big |
| 16.7 → 18.9 | circle | dark iris closes (.8), then holds |

Flood: icon pops (back.out 1.7), a copy scales to cover the screen (.8 power2.in), then the background swaps. Small 3D stickers pop in per beat (back.out 1.8) and spin out. On mobile there is no pin: words rise and fade in, .05s apart.

## E. Elsewhere
- Contact character: Rive wave, 6 expressions crossfading .18s; still images on mobile.
- 404: headline rolls between three phrases every 2.4s, 45ms per letter.
- `/johnny`: separate story page with scroll-scrubbed video and a drawn signature (not itemised here).

## Reduced motion
Lenis, tilt, particles, marquees, rotating word, parallax and pinned scene turn off; CSS transitions are removed.
