# active-canvas - TODO

Direction for the library: tailored to what the editor needs, neither a patchwork nor an all-purpose engine. Sections are in the order of work. Remove an item once done.

## Open: UI

Rework the interactivity of objects around three states:

- **hover**: a click will hit this object
- **active**: the object is held by the pointer; only for objects that can be dragged
- **selected**: the object being worked on; the strongest mark, never mistaken for the focus of the page

A mark never changes the content itself (color, shape, size of a tile) and keeps its size on the screen at any zoom.

- [ ] Decide which of the remaining objects are interactive, e.g. sector contours
- [ ] One way of handling the states, shared by all interactive objects

## Open: Canvas objects

- [ ] Persistent objects with an identity and changeable state for the remaining objects, instead of recreating them on every change
- [ ] `ContourPart`: one shared look of sector contours, with common drawing, thicknesses and opacities for the closed, triangulated and edited contour
- [ ] Consider keeping the colors of canvas objects next to the objects instead of in `canvas.css`, without the `@property` blocks

## Open: Motion

- [ ] Make the canvas world fluid: intermediate states, animated elements

## Open: Editor

- [ ] Editor options to turn features on and off, e.g. the grid
- [ ] Link elements of the editor panel with edges on the canvas, so that clicking one triggers the other

## Later: HTML over the canvas

- [ ] Deep analysis of moving everything beyond drawn curves (labels, tooltips, menus, cards) to HTML placed over the canvas: one look with the design system, staying in step with the canvas while the view moves, performance with many elements, pointer events, saving as an image, the API of the library and of `irr-design-system`

## Later: Effects

- [ ] Subtle premium effects: shimmering elements, glowing grid
- [ ] Decide whether moving from the plain 2D canvas to WebGL with `ogl` is worth it for these effects
