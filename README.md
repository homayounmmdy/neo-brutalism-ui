<div align="center">

# Neo Brutalism UI

**Bold borders. Hard shadows. Loud colors.**
A React component kit for interfaces that refuse to be beige.

[![CI](https://github.com/homayounmmdy/neo-brutalism-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/homayounmmdy/neo-brutalism-ui/actions/workflows/ci.yml)
[![Storybook](https://img.shields.io/badge/Storybook-live-ff4785?logo=storybook&logoColor=white)](https://homayounmmdy.github.io/neo-brutalism-ui/)
![React](https://img.shields.io/badge/React-18%20%7C%2019-61dafb?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow.svg)](LICENSE)

### [▶ Browse every component in Storybook](https://homayounmmdy.github.io/neo-brutalism-ui/)

![Neo Brutalism UI dashboard example](.github/assets/preview.png)

</div>

## Features

- **22 components**: Button, Badge, Card, Alert, Stat, SectionHeader, Tabs, ThemeToggle, Input, Textarea, Select, DatePicker, Checkbox, CheckboxGroup, RadioGroup, Switch, Field, FieldError, Table, Progress, Modal and Tooltip.
- **One color system**: every component takes `color`: `neutral`, `yellow`, `cyan`, `pink`, `lime`, `violet`, `orange`, `red`, `green`.
- **Light and dark** modes from one `dark` class, with a `useTheme` hook and a `ThemeToggle`.
- **Themeable** with CSS variables: border width, shadows, radius, fonts and every color.
- **Accessible**: labels and descriptions wired with `aria-*`, keyboard support in Select, DatePicker, Tabs and Modal, focus trapping, visible focus, reduced motion.
- **Typed** with strict TypeScript; props are documented in Storybook.
- **No Tailwind needed** in your app: one prebuilt CSS file. React is the only peer dependency.

## Install

```bash
npm install github:homayounmmdy/neo-brutalism-ui
```

Then import the styles once, at the root of your app:

```tsx
import "@homayounmmdy/neo-brutalism-ui/styles.css";
```

## Usage

```tsx
import { Button, Card, Input, Switch } from "@homayounmmdy/neo-brutalism-ui";

export function Newsletter() {
   return (
      <Card title="Stay in the loop" shadow="xl">
         <Input label="Email" type="email" placeholder="you@example.com" color="yellow" />
         <Switch label="Weekly digest" defaultChecked />
         <Button color="yellow" fullWidth>
            Subscribe
         </Button>
      </Card>
   );
}
```

Form controls work controlled (`value` + `onChange`) or uncontrolled (`defaultValue`) and pass native attributes through. `Input`, `Textarea`, `Select` and `DatePicker` take `label`, `hint` and `error`.

## Dark mode

Add `class="dark"` to `<html>`, or let the hook do it (it follows the system setting and remembers the choice):

```tsx
import { useTheme, ThemeToggle } from "@homayounmmdy/neo-brutalism-ui";

const { theme, toggleTheme } = useTheme();
// or just drop in <ThemeToggle />
```

## Theming

Override the tokens anywhere:

```css
:root {
   --nb-border-width: 3px;
   --nb-radius: 6px;
   --nb-shadow-lg: 8px 8px 0 0 #000;
   --nb-font: "Space Grotesk", system-ui, sans-serif;
}
```

The full list of tokens, and how to add your own color, is on the [Theming page](https://homayounmmdy.github.io/neo-brutalism-ui/?path=/docs/theming--docs).

## Components

| Group      | Components                                                                                                                                   |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Components | Button, Badge, Card, Alert, SectionHeader, Tabs, ThemeToggle                                                                                 |
| Forms      | Input, Textarea, Select, DatePicker (date, time, date and time, month, week), Checkbox, CheckboxGroup, RadioGroup, Switch, Field, FieldError |
| Data       | Table, Stat, Progress                                                                                                                        |
| Overlays   | Modal, Tooltip                                                                                                                               |

Each one has a Playground with live controls, its variants and states, and generated prop docs in [Storybook](https://homayounmmdy.github.io/neo-brutalism-ui/). Two full examples, a sign-up form and a dashboard, show them working together.

## Development

```bash
git clone https://github.com/homayounmmdy/neo-brutalism-ui.git
cd neo-brutalism-ui
npm install
npm run storybook   # http://localhost:6006
```

| Script                                  | What it does                                        |
| --------------------------------------- | --------------------------------------------------- |
| `npm run storybook`                     | Storybook with hot reload                           |
| `npm run build`                         | Build the library to `dist/` (ESM, CJS, types, CSS) |
| `npm run build-storybook`               | Build the static Storybook                          |
| `npm test`                              | Tests (Vitest and Testing Library)                  |
| `npm run lint` / `typecheck` / `format` | ESLint, TypeScript, Prettier                        |

Storybook deploys to GitHub Pages on every push to `main`. See [CONTRIBUTING.md](CONTRIBUTING.md) for the project layout and how to add a component.

## License

[MIT](LICENSE) © Homayoun Mohammadi
