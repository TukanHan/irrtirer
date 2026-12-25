# Editor panel - notes

## Spacing

- A view is a column of sections: header, actions, content. The gap between sections is 20px (`gap-5`), set once on the view's host.
- The header is a section like any other: it has no outer margin of its own.
- The gap between form fields is 16px (`gap-4`). A button that sets a form value, like the image picker, counts as a field.
- The gap between field groups is 20px (`gap-5`), open or collapsed.
- The gap between buttons is 10px (`gap-2.5`), stacked or side by side.
- The gap between list items is 6px (`gap-1.5`), also between a list item and its expanded sublist.

## Empty states

- An empty state is a short text with the `empty-state` typography class, centered in the free space below the last section (`m-auto`). Inside an expanded list item it is centered horizontally only.

## Actions

- `accent` marks the main action: the one the user opens the view for, which moves the work forward. A view has at most one, and none when it has no such action.
- `danger` marks only a destructive action.
- The main action comes first in a stacked menu.
- A view opened from another view has its actions in one row of equal-width buttons: the way back first, the main action last.
- A destructive action comes last; in a menu it follows a separator.
- Removing or overwriting saved project data asks for confirmation in a dialog. A change that the view's cancel button can still undo does not.
