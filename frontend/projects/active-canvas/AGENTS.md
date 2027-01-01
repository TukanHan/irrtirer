# active-canvas - local AI guidelines

Interactive 2D canvas: camera, scene, pointer input, motion and base classes of objects. Tailored to what the editor in `irrtirer` needs, not an all-purpose engine.

Extends `../../AGENTS.md`.

## Local context

- **Boundary:** the library knows no sectors, vertices or tiles. Objects showing them live in `irrtirer` and extend the base classes from here.
- **World coordinates:** centimeters, with the Y axis pointing down. A length is defined in centimeters when it scales with the world, in CSS px when it stays constant on the screen.
- **Object** (`...Object`): stands on the scene by itself and may react to the pointer.
- **Content** of an object: what the object is, e.g. the shape and color of a tile. Drawn on the canvas (`drawContent`) and saved in an image.
- **UI** of an object: what the editor shows about it or lets the user change it with, e.g. hover, selection, handles. An Angular component above the canvas (`createUi`), never saved in an image. An object has content, UI or both.
- **Part** (`...Part`): an element of the look shared by several objects, e.g. a text. It only draws; state such as hover stays in the object. Takes its style when created, its place and size in CSS px when drawn.
- **Base class of an object:** `TransformedObject` when the whole object scales with the world; `CanvasObject` when anything in it keeps its size in pixels, e.g. lines or handles.
- **Allocations:** code that runs every frame for every object (drawing, animation) creates no objects. Everywhere else vectors are immutable and operations return new ones.
- **Input:** mouse and touchpad only; touch screens are not supported.
