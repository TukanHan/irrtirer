# active-canvas - TODO

Direction for the library: tailored to what the editor needs, neither a patchwork nor an all-purpose engine. Sections are in the order of work. Remove an item once done.

## Open: Interaction

One behavior in every view: a click acts, a drag moves what is under the pointer (a vertex of the edited contour, otherwise the view), the wheel zooms.

- [ ] Persistent object for the edited contour, with all its vertices visible
- [ ] Detect the contour vertex under the pointer: highlight it, select it with a click; a click elsewhere adds a vertex after the selected one
- [ ] Move contour vertices by dragging them
- [ ] Keyboard while the canvas has focus: arrows, +/-, Shift+1 to fit everything; a fit button also in the tray
- [ ] Even pace of pinch zoom on a touchpad
- [ ] Discreet icon on the canvas that opens a short list of the controls of the current view

## Open: Canvas objects

- [ ] Persistent objects with an identity and changeable state for the remaining objects, instead of recreating them on every change
- [ ] Detect the remaining objects under the cursor: hover, click
- [ ] Split the existing objects into elementary ones (labels, frames, vertices, buttons, shapes) that objects are composed of, with richer looks such as highlights

## Open: Motion

- [ ] Make the canvas world fluid: intermediate states, animated elements

## Open: Editor

- [ ] Editor options to turn features on and off, e.g. the grid
- [ ] Link elements of the editor panel with edges on the canvas, so that clicking one triggers the other

## Open: Documentation

- [ ] Replace the generated `README.md` with one page: units, meaning of zoom, layer order, controls, writing a custom object
- [ ] Correct the data models entry in `AGENTS.md`

## Later: Effects

- [ ] Subtle premium effects: shimmering elements, glowing grid
- [ ] Decide whether moving from the plain 2D canvas to WebGL with `ogl` is worth it for these effects
