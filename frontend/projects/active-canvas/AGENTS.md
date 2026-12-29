# active-canvas - local AI guidelines

Interactive 2D canvas: camera, scene, pointer input, motion and base classes of objects. Tailored to what the editor in `irrtirer` needs, not an all-purpose engine.

Extends `../../AGENTS.md`.

## Local context

- **Boundary:** the library knows no sectors, vertices or tiles. Objects showing them live in `irrtirer` and extend the base classes from here.
- **World coordinates:** centimeters, with the Y axis pointing down.
- **Base class of an object:** `TransformedObject` when the whole object scales with the world; `CanvasObject` when any part keeps its size in pixels, e.g. lines or handles.
- **Allocations:** code that runs every frame for every object (drawing, animation) creates no objects. Everywhere else vectors are immutable and operations return new ones.
- **Input:** mouse and touchpad only; touch screens are not supported.
