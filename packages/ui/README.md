# @honeymelon/ui

Shared Vue 3 primitives and design tokens for the Honeymelon desktop app and website.

## Usage

Import a component family from its subpath:

```ts
import { Button } from '@honeymelon/ui/button';
import { Dialog, DialogContent } from '@honeymelon/ui/dialog';
```

Or import the full barrel:

```ts
import { Button, Dialog } from '@honeymelon/ui';
```

## Styles

Each app imports Tailwind first, then the shared theme:

```css
@import 'tailwindcss';
@import 'tw-animate-css';
@import '@honeymelon/ui/styles.css';
```

`styles.css` owns the honey/amber colour palette and the compact desktop radius scale.
Apps keep only their own app-specific animations and base tweaks.

The theme uses the `@source "../components"` directive so Tailwind scans these shared
components for utility classes. If the component folder moves, update that path.

## Conventions

- Components use `<script setup lang="ts">` and `reka-ui` primitives.
- Class merging uses `cn` from `@honeymelon/utils`.
- Variant definitions live in each family's `index.ts` (`buttonVariants`, `badgeVariants`, …).
- Prefer adding or editing components here instead of duplicating primitives in an app.
