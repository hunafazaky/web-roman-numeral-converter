# Roman Numeral Converter

**Created by: [Hunafa Zaky](https://hunafazaky.github.io)**

A simple Vite + TypeScript frontend that converts numbers into Roman numerals.

## Tech stack

- Vite
- TypeScript
- Tailwind CSS (via `@tailwindcss/vite`)

## How it works

The app mounts a converter interface inside `src/main.ts` and delegates the converter logic to `src/convert.ts`. When a user enters a number, the app validates the input and displays the Roman numeral equivalent for values between 1 and 3999.

## Run locally

```bash
pnpm install
pnpm dev
```
