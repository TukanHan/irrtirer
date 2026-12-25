# active-canvas - local AI guidelines

Core logic for the interactive canvas, drawing algorithms, and canvas-related state.

Extends `../../AGENTS.md`.

## Local context

- **Performance first:** heavy drawing runs without Zone.js - keep signal updates and manual redraw triggers minimal and batched.
- **Allocations:** code that runs every frame for every object (drawing, animation) creates no objects; everywhere else vectors are immutable and operations return new ones.
- **Data models:** primary interfaces for `Sector`, `ImageObject`, and `ActiveCanvas` live here.
- **Math:** prefer pure functions for coordinate and geometry calculations; cover them with unit tests (`vitest-canvas-mock` is available for canvas APIs).
