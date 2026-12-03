# Hollow Creek Animal Rescue — accessibility audit sample

A fictional nonprofit website, built **intentionally with accessibility barriers** to use as a WCAG 2.2 AA audit and remediation case study.

> Hollow Creek Animal Rescue is not a real organization. Names, addresses, phone numbers and statistics are made up.

## Pages in scope

| Page | File | Key flows |
|---|---|---|
| Home | `index.html` | Navigation, hero carousel, adoptable animal cards, newsletter signup, promo popup |
| Events | `events.html` | Tabbed event tables, FAQ accordion, embedded map |
| Donate | `donate.html` | Amount picker, donor info form, validation, session timeout |

`map.html` is only an embedded placeholder used by the Events page.

## Running it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

To host it for screen reader and mobile testing, push the folder to a GitHub repo and turn on GitHub Pages.

## Suggested portfolio workflow

1. **Tag the "before" state** so you can always link to it:
   `git init && git add . && git commit -m "Baseline (inaccessible)" && git tag v1-before`
2. **Audit** against WCAG 2.2 AA. Suggested method:
   - Automated: axe DevTools, WAVE, Lighthouse
   - Keyboard-only walkthrough of every page and flow
   - VoiceOver on macOS (Safari) and VoiceOver on iOS
   - 200% text zoom, 400% zoom / 320px reflow, text spacing bookmarklet
   - Color contrast checks (including non-text contrast and states)
   - Wait on each page for a while: some issues are time-based
3. **Log findings** with: WCAG success criterion, severity, location, user impact, steps to reproduce, recommended fix.
4. **Remediate** on a branch, one commit (or PR) per issue or issue group, referencing the finding ID.
5. **Re-test** and tag `v2-after`. Publish both versions (for example `/before/` and `/after/` on GitHub Pages) so reviewers can compare.
6. **Check your coverage** against the sealed answer key (provided separately). Only open it after your audit is finished.

## Remediation constraints (to make it realistic)

Pretend a client handed you this site with these rules:

- Keep the visual design and brand colors recognizable. Adjust shades for contrast, but don't redesign.
- Keep the carousel (marketing insists), but make it conform.
- The promo popup must stay, but you can change when and how it appears.
- No frameworks; stay with plain HTML, CSS and JavaScript.
