# active-canvas - TODO

Direction for the library: tailored to what the editor needs, neither a patchwork nor an all-purpose engine. Remove an item once done.

## Open: Rendering

- [ ] Decide whether moving from the plain 2D canvas to WebGL with `ogl` is worth it

## Open: Motion

- [ ] Make the canvas world fluid: intermediate states, animated elements, smooth zoom
- [ ] Zoom by travelling to an element, a position or a frame

## Open: Canvas objects

- [ ] Split the existing objects into elementary ones (labels, frames, vertices, buttons, shapes) that objects are composed of, with richer looks such as highlights

## Open: Editor

- [ ] Editor options to turn features on and off, e.g. the grid
- [ ] Link elements of the editor panel with edges on the canvas, so that clicking one triggers the other
