# irrtirer - local AI guidelines

Main application: mosaic generation, sector management, primary UI.

Extends `../../AGENTS.md`.

## Local context

- **Styling:** Tailwind CSS for layout and utilities. Avoid creating or changing stylesheet files when possible.
- **Typography:** the look of app text (size, weight, color, letter spacing, case) comes only from a class in `src/styles/utilities/typography`, never from component styles or Tailwind classes put together in a template. A class is named after the role of the text and has a story. Reuse an existing role before adding a new one.
- **Editor panel:** before creating or changing the template or look of a view in `src/app/tool`, read `standard/editor-panel.md` and follow it.
- **Forms:** Signal Forms (`@angular/forms/signals`) exclusively.
- **UI components:** all UI atoms (buttons, inputs, dialogs, icons, ...) come from `irr-design-system`.
- **ids look:** change it only through semantic or public component tokens (no selectors into `ids-` classes, no `::ng-deep`); never import `irr-design-system/internal`.
- **Canvas sizes:** a size that grows with an object is defined in centimeters for one reference size of that object (1 cm for a tile) and multiplied by a single scale, never as a ratio of another ratio.
- **Translations:** every user-facing string of the app goes through ngx-translate with keys in both `en.json` and `pl.json`.
- **Tests:** Vitest specs next to the tested file; welcome for logic and non-trivial components.
