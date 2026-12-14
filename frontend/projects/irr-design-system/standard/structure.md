# Structure

Where code lives, what each entry point exports and what the library depends on.

## entry-point-per-family · MUST

Each component family (a component with its variants and parts) lives in its own secondary entry point with `ng-package.json` and `public-api.ts`. Do not merge unrelated families to make bigger packages. Test doubles for consumers live in a nested `testing` entry point of their family (`irr-design-system/icon/testing`).

**Check (review):** folder listing.

## internal-entry-point · MUST

Shared library internals live in the `internal` entry point. It is not part of the consumer API.

**Check (review):** no consumer-facing `public-api.ts` re-exports from `irr-design-system/internal`.

## cross-entry-imports-by-package · MUST

Code in one entry point imports another by package path (`irr-design-system/internal`), never by a relative path.

**Check (build).**

## empty-root-api · MUST

`src/public-api.ts` exports nothing; consumers import entry points only.

**Check (lint).**

## named-exports · MUST

`public-api.ts` uses named exports only.

**Check (lint).**

## public-symbol-prefix · MUST

Every symbol exported from a consumer-facing entry point starts with `Ids` (constants: `IDS_`, provider functions: `provideIds`), including types used by component inputs.

**Check (lint, review):** lint covers exported names; review the types used by component inputs.

## no-internal-exports · MUST

Parts used only inside the library (e.g. an overlay panel, a counter) are not exported from a consumer-facing `public-api.ts`.

**Check (review):** each `public-api.ts`.

## folder-layout · MUST

The main component of an entry point sits in its root; its parts and services go to subfolders. An entry point with several equal components (`action`, `form`) puts each in its own subfolder. The root contains nothing else besides `ng-package.json` and `public-api.ts`.

**Check (review):** folder listing.

## file-name-matches-class · MUST

A file and its folder are named after the class they declare, without the `Ids` prefix, in kebab-case (`IdsTextInput` → `text-input/text-input.ts`).

**Check (review):** class names against file paths.

## one-declaration-per-file · MUST

A file declares one class.

**Check (lint).**

## presentational-only · MUST

Components know nothing about the app that uses them: no imports from app code and no app-level infrastructure (state management, translations, data access). Text comes in through inputs or content projection; text the component renders on its own comes from its i18n dictionary (`structure/own-texts`).

**Check (review):** grep imports for app paths and such libraries (e.g. `@ngrx`, `@ngx-translate`, `HttpClient`).

## own-texts · MUST

Text a component renders on its own (a close button's label, "next" / "previous") is not a literal in its template. The entry point declares the component's dictionary with `createIdsI18n`, with `en` and `pl`, in `<family>-i18n/<family>-i18n.ts`, exported as `IDS_<FAMILY>_I18N`. The component reads it with `injectIdsI18n`, a signal of texts in the current language taken from `IDS_LANGUAGE`; a regional code (`pt-BR`) falls back to its language (`pt`), and a missing language or phrase to `en`. The app sets `IDS_LANGUAGE` and adds languages or overrides phrases with `provideIdsI18n(IDS_<FAMILY>_I18N, { ... })` in its app config.

**Check (review):** grep templates for literal text, including attributes (`ariaLabel`, `title`, `alt`).

## dependencies · MUST

Components are built from scratch. The library builds on Angular's foundation packages, which provide capabilities the app relies on anyway (framework, forms, router, CDK behavior without a look), and on the packages they require. Packages that ship ready-made components or a look (e.g. Angular Material) or any other third-party library are not used. Every package the library imports is listed in its `package.json`.

**Check (review):** imports against `peerDependencies` (e.g. `@angular/forms`, `rxjs`).
