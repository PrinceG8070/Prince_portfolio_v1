# API spec

**The site has no inquiry API.** The four-step form runs in the browser and opens the visitor's email app with a `mailto:` draft.

## Steps and rules
| Step | Input | Rule to continue |
|---|---|---|
| 1 Reason | one of 5 reasons | one is picked |
| 2 Details | choices that depend on the reason, plus free text for "other" or reasons without choices | at least one choice, or non-empty text |
| 3 You | name, email | name not empty; email matches `^\S+@\S+\.\S+$` |
| 4 Send | review and edit links | "Open email draft" or copy the message |

Output: `mailto:<address>?subject=<encoded>&body=<encoded>`. Copy falls back to showing the address if the clipboard fails.

If you later send from a server, add `POST /api/inquiries` with the same rules, a spam trap and rate limiting. That would be your addition.
