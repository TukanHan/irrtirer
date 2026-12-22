# Emphasis - working notes

Temporary: only what is left to do and what the standard does not say yet. The rules live in `standard/visual.md` (`emphasis`, `emphasis-dark`, `emphasis-light`), the finished looks in the code. Delete this file once all lists are empty.

## To do

- [ ] **Form field frame, dark theme:** add a faint ambient glow, without touching the tuned line along the bottom.
- [ ] **Standard:** move the instructions below to `standard/visual.md`.

## Idea, not decided

- **Light theme gradient:** instead of a lighter and a darker shade of one hue, a few neighboring hues around the blue of the dark theme. Open question: does it still read as a translation of the dark theme, and is it easy to maintain? Try it on one element first.

## Not in the standard yet

### Both themes

- One emphasis per element at a time: a stronger one replaces a weaker one instead of stacking. A focus ring is a separate element and does not count.
- Focus stays visible without relying on a glow.
- Glow, gradient and sheen stay the same on hover and press.

### Dark theme

- **Ambient glow:** pure decoration, barely visible, the same for all elements of a kind. Only on elements with a body (framed buttons, form field frames) and on the neutral snackbar icon. It gives way to any emphasis.

### Light theme

- **Main action:** the gradient lies on the fill, in two layers: lighter toward the edges and darker toward the bottom right corner. They overlap unevenly on purpose, for an organic look. On average the button keeps the color of its fill; accent and danger are equally strong.
- **Line that marks a place:** half of the normal lightness difference, because it is covered over half of the length.
- **Sheen:** equally strong and frequent everywhere. On a line that marks a place it spreads from the center to both ends; on a ring or an icon it passes diagonally; on progress its length and speed follow the width of the whole element, never the value.
