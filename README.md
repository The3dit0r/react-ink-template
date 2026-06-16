# React Ink Template

A small TypeScript starter for building command-line apps with [Ink](https://github.com/vadimdemedes/ink), React, and ESM.

The project is intentionally minimal: it includes a responsive root layout, a path alias, a local stdout-dimensions hook, and an example app context that you can replace with your own application state.

## Features

- React 18 + Ink 5
- TypeScript with strict compiler settings
- ESM output for modern Node.js
- `@/*` path alias for imports from `src`
- `tsc-alias` rewrite step so compiled JavaScript runs in Node
- Responsive terminal dimensions via `src/hooks/use-stdout-dimensions.ts`
- Example `AppProvider` and `useAppContext` pattern
- Example text input flow with `ink-text-input`

## Requirements

- Node.js 18 or newer
- npm

## Getting Started

Install dependencies:

```sh
npm install
```

Build the app:

```sh
npm run build
```

Run the compiled CLI:

```sh
npm start
```

Ink apps need an interactive terminal. Some task runners and editor output panels do not support raw mode, which can cause Ink to print a raw-mode warning. Run the app in a normal terminal when testing interactive input.

## Project Structure

```txt
src/
  app/
    context.tsx              Example app-level React context
    index.tsx                Main Ink UI component
  hooks/
    use-stdout-dimensions.ts Responsive terminal dimensions hook
  main.tsx                   Ink render entry point
```

Build output is written to `build/`.

## Path Alias

Imports from `@/*` point to `src/*`.

```ts
import { useAppContext } from "@/app/context.js";
import useStdoutDimensions from "@/hooks/use-stdout-dimensions.js";
```

The `.js` extension is intentional. With TypeScript `moduleResolution: "node16"` and ESM output, source imports should use the extension that will exist after compilation.

## Example App Context

`src/app/context.tsx` provides a small example of shared application state:

```tsx
export function AppProvider({ children }: AppProviderProps) {
	const [name, setName] = useState("Developer");
	const value = useMemo(() => ({ name, setName }), [name]);

	return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
```

The provider is mounted in `src/main.tsx`, and components can read or update the state with:

```tsx
const { name, setName } = useAppContext();
```

Use this pattern for state that needs to be shared across multiple screens or components. For local input state, keep `useState` close to the component that owns it.

## Scripts

- `npm run build` - compile TypeScript and rewrite path aliases
- `npm run dev` - run TypeScript in watch mode
- `npm start` - clear the terminal and run the compiled app

## Customizing This Template

After copying or cloning the template:

1. Rename the package in `package.json`.
2. Replace the example UI in `src/app/index.tsx`.
3. Replace or extend `src/app/context.tsx` with your app state.
4. Add reusable hooks under `src/hooks`.
5. Build with `npm run build` before publishing or running from `build/`.
