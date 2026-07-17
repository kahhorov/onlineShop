# Condexa UI Documentation

This workspace now includes a local UI library named `codexa-ui` version `1.0.0`.

## What is included

- `codexa-ui` local package in `packages/codexa-ui`
- `src/App.jsx` documentation page showcasing 10 core components
- Tailwind-based styled component behavior with no extra external UI packages
- Built-in code previews and copy button examples for every component section

## Run the demo

```bash
npm install
npm run dev
```

Open the development server and explore the Condexa UI documentation interface.

## Package usage

The library is registered locally in `package.json` as:

```json
"codexa-ui": "file:./packages/codexa-ui"
```

You can import components using:

```jsx
import { Button, Card, Alert } from "codexa-ui";
```

## Available components

- `Button`
- `Card`
- `Alert`
- `Drawer`
- `Tabs`
- `Input`
- `Badge`
- `Tooltip`
- `Switch`
- `Progress`
# onlineShop
