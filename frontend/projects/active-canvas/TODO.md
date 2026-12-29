# active-canvas - TODO

Direction for the library: tailored to what the editor needs, neither a patchwork nor an all-purpose engine. Sections are in the order of work. Remove an item once done.

## Open: Interaction

One behavior in every view: a click acts, a drag moves what is under the pointer (a vertex of the edited contour, otherwise the view), the wheel zooms.

- [ ] Keyboard while the canvas has focus: arrows, +/-, Shift+1 to fit everything; a fit button also in the tray
- [ ] Even pace of pinch zoom on a touchpad
- [ ] Discreet icon on the canvas that opens a short list of the controls of the current view

## Open: Canvas objects

- [ ] Persistent objects with an identity and changeable state for the remaining objects, instead of recreating them on every change
- [ ] React to the pointer in the remaining objects: hover, click
- [ ] Clicking a tile in the mosaic selects it on the list in the editor panel, as in the tray
- [ ] Look of the selected tile closer to the focus in the app, if tiles are to have such a mark at all
- [ ] Tile details: another tile stays selected on the canvas and its mark does not go away
- [ ] Mark of the selected tile disappears when the view is too far away, like the hover does
- [ ] `ContourPart`: one shared look of sector contours, with common drawing, thicknesses and opacities for the closed, triangulated and edited contour
- [ ] Final look of the frame around the tile under the pointer in the tray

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
