# irrtirer - TODO

Remove an item once done.

## Open: Layout

- [ ] Look into the appearance of the tile details view
- [ ] In the tile lists (tray and mosaic generation), show a thumbnail with the shape and color of the tile and the first 8 characters of its ID instead of the full ID
- [ ] Make the expanded tile lists easier to read: tile rows blend with the set and sector rows, and an indent alone does not help much
- [ ] In yes / no dialogs, show the destructive option in red

## Open: Tray

- [ ] Redesign how tiles are arranged in the tray: a more algorithmic layout in which tiles do not overlap

## Open: Mosaic generation

- [ ] Do not start the generation automatically when the view opens; add a "Generate" button that starts it
- [ ] Do not discard the result after the generation; remember the arrangement it produced
- [ ] Decide what happens when the user switches tabs during the generation:
    - a dialog to choose between stopping with the sectors left to accept and running to the end with everything, or
    - generation in the background with the result kept in a store: the user can move around the app, but the parameters are locked until it ends, because changing them would break the arrangement

## Open: Styles

- [ ] Rewrite the remaining SCSS files to Tailwind or plain CSS

## Open: Onboarding

- [ ] On the first visit to the editor, show a dialog with example projects to explore
- [ ] Consider a tutorial-like approach to the whole app that also shows off what is possible to achieve (reference: Crusader Kings III)
