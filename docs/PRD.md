# Product requirements

## Purpose
A portfolio that shows shipped work through a playful character identity and turns visitors into inquiries.

## Audience (my inference)
Hiring managers, founders wanting contract or product help, teams wanting consulting.

## Pages
| Route | Job |
|---|---|
| `/` | Introduce, prove, invite |
| `/work`, `/work/[slug]` | Filterable grid and case studies |
| `/capabilities` | Six services tied to past work |
| `/about` | Story and toolbox |
| `/labs`, `/labs/[slug]` | Open-source templates |
| `/inquire` | Four-step email draft |
| `/johnny` | Story page for the dog |

A `/resume` page also exists behind a password and is outside this spec.

## Requirements
1. Contact is reachable from every page.
2. Work filters: All, Featured, Product, Frontend, Commerce, Platforms, Full-Stack, AI.
3. Each case study states problem, solution, role, date and stack.
4. The email address can be copied.
5. The inquiry never claims to have sent anything.
6. All content works without the animations and with reduced motion.

## Quality targets (my proposal)
LCP under 2.5s on mobile, CLS under 0.1, WCAG 2.2 AA, usable at 360px. The loader's 1.1–1.4s minimum hold works against the LCP target, so measure it.
