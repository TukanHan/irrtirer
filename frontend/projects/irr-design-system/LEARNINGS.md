# irr-design-system - learnings

Knowledge gained while shaping the visual language. Not rules: those live in `STANDARD.md`.

## CSS techniques

- `light-dark(<light>, <dark>)` picks a value by the used `color-scheme`; one token covers both themes.
- `color-mix(in srgb | oklab, <a> <p>%, <b>)` derives tints, hover fills and translucent borders from one base color (`transparent` as `<b>` gives alpha). `oklab` mixes evenly for text shades.
- OKLCH (`oklch(L C H)`): perceptual lightness, so colors with the same L and C look equally strong; change only H for a new accent. Chroma has an sRGB ceiling per hue.
- `@property` registers a custom property with a type, so it can be transitioned (e.g. an angle driving a gradient that travels along a border).
- `filter: drop-shadow()` follows the drawn shape (a line, an icon), unlike `box-shadow`, which follows the box: the way to get a thin glow.
- Tokens built from other tokens resolve where they are declared. Re-declare them on every theme container (`:root, [data-theme]`), so a nested `data-theme` recomputes them.
- Reduced motion: keep `opacity` and color transitions, drop transforms and animations.

## Process

- Inventory what exists before designing; it exposes accidental inconsistencies.
- Collect references in batches and say what works in each; hypotheses that read well (pulsing glow) can feel kitschy once seen.
- Decide by looking: an HTML specimen with candidate tokens settles questions that discussion cannot.
- Directions first, values later; values are tuned on the specimen.
- Group components into archetypes before styling them; one recipe per archetype keeps the system consistent.

## Composition (for the app)

- One main object per view; secondary functions and info are supporting actors around it. Emptiness comes from the lack of such a center.
- Expression comes from content and background; controls stay quiet but crafted.
- Two registers: functional (the tool) and expressive (about pages, heroes, storytelling) with display type, ambient backgrounds and motion.
- Glass needs something behind it: place floating layers over content, not over flat surfaces.
