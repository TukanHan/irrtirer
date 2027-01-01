# active-canvas - TODO

Direction for the library: tailored to what the editor needs, neither a patchwork nor an all-purpose engine. Sections are in the order of work. Remove an item once done.

## Open: UI

Rework the interactivity of objects around three states:

- **hover**: a click will hit this object
- **active**: the object is held by the pointer; only for objects that can be dragged
- **selected**: the object being worked on; the strongest mark, never mistaken for the focus of the page

A mark never changes the content itself (color, shape, size of a tile) and keeps its size on the screen at any zoom.

- [ ] One way of handling the states, shared by all interactive objects
- [ ] Clean up the code of sectors and tiles on the canvas after the changes of their look and states

## Open: Editor

- [ ] Editor options to turn features on and off, e.g. the grid

## Later: Effects

- [ ] Subtle premium effects: shimmering elements, glowing grid
- [ ] Decide whether moving from the plain 2D canvas to WebGL with `ogl` is worth it for these effects
