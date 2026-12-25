# active-canvas - TODO

Direction for the library: tailored to what the editor needs, neither a patchwork nor an all-purpose engine. Sections are in the order of work. Remove an item once done.

## Open: Foundations

- [ ] One `Vector` and one `Size`, owned by the library and used by the app, with vector operations as static functions on `IVector`
- [ ] Objects with a position, rotation, scale and a shape in local coordinates; the canvas transforms them to the screen
- [ ] Separate the public part of `CanvasObject` from the internal one and fix the type of its rendering context
- [ ] Zoom where a greater value means closer
- [ ] Apply `scaleFactor` in the canvas instead of in every object

## Open: Rendering

- [ ] Redraw at most once per frame, no matter how many changes were made
- [ ] Add many objects at once with a single sort
- [ ] Skip objects outside the viewport
- [ ] Sharp image on HiDPI screens

## Open: Canvas objects

- [ ] Persistent objects with an identity and changeable state, instead of recreating them on every change
- [ ] Detect the object under the cursor: hover, click, drag
- [ ] Split the existing objects into elementary ones (labels, frames, vertices, buttons, shapes) that objects are composed of, with richer looks such as highlights

## Open: Navigation

- [ ] Pan while clicking on the canvas is in use (space or middle button), report a click only when the pointer did not move
- [ ] Touchpad and touch: two-finger pan, pinch zoom
- [ ] Sensible default zoom limits
- [ ] Keyboard: arrows, +/-, fit to view

## Open: Motion

- [ ] Make the canvas world fluid: intermediate states, animated elements, smooth zoom
- [ ] Zoom by travelling to an element, a position or a frame

## Open: Editor

- [ ] Editor options to turn features on and off, e.g. the grid
- [ ] Link elements of the editor panel with edges on the canvas, so that clicking one triggers the other
- [ ] Move contour vertices by dragging them on the canvas

## Open: Documentation

- [ ] Replace the generated `README.md` with one page: units, meaning of zoom, layer order, writing a custom object
- [ ] Correct the data models entry in `AGENTS.md`

## Later: Effects

- [ ] Subtle premium effects: shimmering elements, glowing grid
- [ ] Decide whether moving from the plain 2D canvas to WebGL with `ogl` is worth it for these effects
