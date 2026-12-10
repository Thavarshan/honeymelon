# Honeymelon

Honeymelon is a remux-first media converter for macOS Apple Silicon, with a
Vue marketing site and VitePress documentation. This repository is an npm
workspaces + [Turborepo](https://turbo.build/) monorepo that keeps the shipped
desktop app intact while making framework-independent code reusable.

## Repository layout

```text
.
├── apps/
│   ├── desktop/            # Tauri 2 + Vue 3 desktop app (Rust in src-tauri/)
│   ├── web/                # Vue 3 + Vite marketing site (honeymelon.app)
│   └── docs/               # VitePress documentation (docs.honeymelon.app)
├── packages/
│   ├── types/              # Shared domain types and contracts
│   ├── utils/              # Shared generic utilities (cn, paths, formatting)
│   ├── core/               # FFmpeg planning/domain logic (no UI runtime)
│   ├── api/                # Tauri IPC clients (no UI runtime)
│   └── ui/                 # Shared Vue 3 components + design tokens
├── support/                # Independent support/issue-tracker repository
├── package.json            # Workspace root and shared scripts
├── turbo.json              # Task graph and cache configuration
└── tsconfig.base.json      # Shared TypeScript compiler defaults
```

The Rust backend, `Cargo.toml`, and `Cargo.lock` remain under
`apps/desktop/src-tauri`; Cargo is still the Rust build system. Tauri
capabilities, plugins, icons, resources, and the bundled `ffmpeg`/`ffprobe`
sidecars are unchanged.

## Requirements

- Node.js `>= 20.19` (`.nvmrc` pins Node 22)
- npm `11.x` (the repository uses npm workspaces; do not use pnpm/yarn/bun)
- Rust stable with the `aarch64-apple-darwin` target
- macOS 13+ on Apple Silicon for the desktop app and FFmpeg sidecars

## Getting started

```bash
npm install

# Desktop app (Tauri + Vite, includes Rust hot reload)
npm run tauri:dev

# Frontend-only desktop development (no Tauri/FFmpeg access)
npm run dev:desktop

# Marketing site
npm run dev:web

# Documentation
npm run dev:docs
```

`npm run dev` runs the desktop and web dev tasks together; documentation runs
separately on port `5174` to avoid Vite port conflicts.

### FFmpeg sidecars

The desktop app bundles `apps/desktop/src-tauri/bin/ffmpeg` and `ffprobe`.
If they are missing, download the Apple Silicon builds:

```bash
npm run download-ffmpeg
```

The desktop `postinstall` only downloads when the sidecars are absent.

## Root scripts

| Command                       | Description                                           |
| ----------------------------- | ----------------------------------------------------- |
| `npm run dev`                 | Run desktop (`tauri dev`) and web dev tasks together  |
| `npm run dev:desktop`         | Vite dev server for the desktop frontend on port 1420 |
| `npm run dev:web`             | Marketing site dev server                             |
| `npm run dev:docs`            | VitePress dev server on port 5174                     |
| `npm run build`               | Build every workspace through Turborepo               |
| `npm run build:desktop`       | Type-check and build the desktop frontend             |
| `npm run build:web`           | Build the marketing site                              |
| `npm run build:docs`          | Build the VitePress site                              |
| `npm run lint`                | Run ESLint/Markdown lint where configured             |
| `npm run typecheck`           | Type-check every workspace                            |
| `npm run test`                | Run all workspace tests                               |
| `npm run test:coverage`       | Run tests with coverage where configured              |
| `npm run clean`               | Remove workspace build/test artifacts                 |
| `npm run tauri:dev`           | Run the full Tauri desktop app                        |
| `npm run tauri:build`         | Build the production macOS DMG                        |
| `npm run rust:check`          | `cargo check` in `apps/desktop/src-tauri`             |
| `npm run rust:test`           | `cargo test` in `apps/desktop/src-tauri`              |
| `npm run rust:fmt`            | Check Rust formatting                                 |
| `npm run rust:lint`           | Run Clippy with warnings denied                       |
| `npm run download-ffmpeg`     | Download/restore the arm64 FFmpeg sidecars            |
| `npm run generate-test-media` | Generate the FFmpeg pipeline test corpus              |

Commands can also be scoped to a workspace, for example:

```bash
npm run build --workspace=@honeymelon/desktop
npm run typecheck --workspace=@honeymelon/web
npm run test --workspace=@honeymelon/desktop
npm run lint --workspace=@honeymelon/web
```

## Environment variables

Desktop development reads these optional overrides (see
`apps/desktop/.env.example`):

| Variable                            | Purpose                                       |
| ----------------------------------- | --------------------------------------------- |
| `HONEYMELON_FFMPEG_PATH`            | Override the FFmpeg binary path               |
| `HONEYMELON_FFPROBE_PATH`           | Override the FFprobe binary path              |
| `VITE_E2E_SIMULATION`               | Enable simulation mode for end-to-end tests   |
| `TAURI_DEV_HOST`                    | Host used by the Tauri/Vite dev server        |
| `HONEYMELON_SKIP_FFMPEG_IF_PRESENT` | Skip the sidecar download when binaries exist |

Do not commit `.env` files or secrets.

## Shared packages and the React path

Most packages are framework-independent:

- `@honeymelon/types` contains only TypeScript contracts.
- `@honeymelon/utils` contains generic helpers with no UI runtime.
- `@honeymelon/core` contains FFmpeg planning, presets, container rules, job
  lifecycle, and error handling.
- `@honeymelon/api` contains Tauri IPC clients (probe, execution, capabilities,
  file discovery, events).

`@honeymelon/ui` is the one Vue-specific package. It owns the shared
shadcn-vue/reka-ui primitives (`Button`, `Badge`, `Dialog`, `Select`, and so on)
plus the honey/amber design tokens in `packages/ui/src/styles/theme.css`. Both
the desktop app and the marketing site consume the same components and theme, so
visual changes happen once instead of once per app.

The framework-independent packages are consumed through workspace dependencies
and thin re-export shims in `apps/desktop/src/lib` and
`apps/desktop/src/services`, which keeps existing imports stable. When a React
frontend is introduced, add it as `apps/desktop-react` (or similar) and consume
the same framework-independent packages; add `packages/ui-react` only when real
shared React components exist. Vue-specific state remains in each Vue app.

There is no `packages/config`: each app keeps its own framework-specific
Vite/TypeScript configuration, with shared compiler defaults in
`tsconfig.base.json`. App-specific CSS (animations, typography plugin, base
tweaks) stays local; only the shared tokens live in `packages/ui`.

## Desktop-specific documentation

Detailed architecture, FFmpeg pipeline behavior, packaging, code style, and
release notes live in [`apps/desktop/README.md`](apps/desktop/README.md),
[`apps/desktop/CLAUDE.md`](apps/desktop/CLAUDE.md), and the VitePress site in
`apps/docs`.

## Continuous integration

GitHub Actions workflows live at the repository root:

- `desktop-ci.yml` — desktop lint/type-check, Rust fmt/clippy/tests, FFmpeg
  pipeline tests, frontend tests, build, fixtures, and audits.
- `web-ci.yml` / `web-deploy.yml` — marketing site checks and GitHub Pages
  deployment.
- `docs-deploy.yml` — VitePress build and deployment.
- `codeql.yml`, `secrets-scan.yml`, and `stale.yml` — security and maintenance.

Workflows use path filters so desktop, web, and docs changes only run the
relevant jobs.

## Support

`support/` is an independent support site/issue tracker and keeps its own
identity and GitHub settings. It is intentionally not converted into a
workspace or published package. See [`support/README.md`](support/README.md)
for its purpose and [`support/REPO_SETTINGS.md`](support/REPO_SETTINGS.md) for
repository settings. User-facing issues should continue to be filed in the
support repository rather than this monorepo unless they concern changes to
the code in this repository.

## License

Honeymelon is licensed under GPL-3.0-or-later. FFmpeg is a separate process
under LGPL-2.1-or-later; see `apps/desktop/LICENSES/FFMPEG-LGPL.txt` and the
third-party notices in `apps/docs/legal/third-party-notices.md`.
