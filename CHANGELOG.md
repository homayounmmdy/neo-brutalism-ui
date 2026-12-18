# Changelog

All notable changes to this project. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-18

The project is now a component library with Storybook as its showcase.

### Added

- Library build: ESM, CommonJS, TypeScript types and one prebuilt `styles.css` (`@homayounmmdy/neo-brutalism-ui`).
- Design tokens as CSS variables (borders, shadows, radius, fonts, surfaces) and a shared color system: `neutral`, `yellow`, `cyan`, `pink`, `lime`, `violet`, `orange`, `red`, `green`.
- New components: Badge, Switch, RadioGroup, Tabs, Modal, Tooltip, Progress, Field.
- Button: `variant="outline"`, `loading`, `fullWidth`, `startIcon`, `endIcon`, `xl` size.
- Input, Textarea, Select and DatePicker: `hint` and `error`, wired to `aria-describedby` and `aria-invalid`; automatic ids.
- Textarea: character counter. Card: `title`, `footer`, `color`, `padding`, `interactive`. Alert: `title`, `icon`. Stat: `change` and `hint`. Table: `color`, `striped`, `caption`, custom empty and loading messages, column `align`. CheckboxGroup: `defaultValue`.
- Storybook docs: Introduction, Getting Started and Theming pages, light/dark toolbar, a11y checks, and two full examples (sign-up form, dashboard).
- Tests with Vitest and Testing Library; CI for format, lint, types, tests and builds.

### Changed

- **Breaking:** one `color` prop replaces `color="btn-…"`, `variant="alert-…"`, `variant="stat-…"` and `focusColor="focus-…"`. `buttonSize` is now `size`.
- **Breaking:** `ContentFrame` is now `Card`, and `InputErrorMessage` is now `FieldError`.
- All CSS classes are prefixed with `nb-`.
- Storybook moved from the Next.js framework to React + Vite, and is built in CI instead of being committed.

### Fixed

- The date picker's button no longer takes the picker's `type` (it could submit a form).

### Removed

- The Next.js demo app (pages, auth, dashboard data fetching), React Query, Recharts, React Hook Form, Lucide, the committed `storybook-static` build and unused images.

## [0.1.0]

- First version: Next.js app with Button, Input, Textarea, Select, DatePicker, Checkbox, Alert, Stat, Table and page examples.

[1.0.0]: https://github.com/homayounmmdy/neo-brutalism-ui/releases/tag/v1.0.0
