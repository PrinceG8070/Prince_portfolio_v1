# Test plan

## Unit
Content schema, unique slugs, filter counts from data, inquiry rules per step, `mailto:` encoding.

## Interaction (Playwright)
- Avatar popup starts at the avatar on the first and later opens; Esc, backdrop and Close return focus.
- Menu opens and closes by keyboard; Tab stays inside.
- Internal link shows the loader for at least 1.1s; back and forward work.
- Pinned statement ends on the full sentence when scrolled through and back.
- Inquiry keeps input when going back; copy works and fails gracefully.

## Accessibility
axe on each route, visible focus, AA contrast, reduced motion.

## Responsive and performance
Widths 360, 768, 1024, 1440. Real touch device. Lighthouse against PRD targets; watch frame rate with blur layers.

## Visual
Compare with `design/reference/`.

## Exit
All pass, no serious axe issues, targets met.
