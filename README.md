# Venn Takehome - Onboarding Form

An onboarding form built with React, TypeScript, and Material UI.

## TL;DR
Just in case you're too lazy to read the rest of this README, here's a quick summary:

Run app (node):
```
npm install
npm run dev
```

Run app (bun):
```
bun install
bun run dev
```

Run tests (bun required):
```
bun install
bun run test
```

## 🚀 Tech Stack

- **Framework**: React + TypeScript + Vite
- **UI Component Library**: Material UI
- **Validation**: Zod
- **Package Manager & Test Runner**: Bun

## 🛠️ Installation

Ensure you have [Bun](https://bun.sh/) installed on your machine.

```bash
# Install dependencies
bun install
```

## 🏃‍♂️ Running the Application

Start the development server:

```bash
bun run dev
```

The application will be available at `http://localhost:5173`.

## 🧪 Running Tests

This project uses Bun's native test runner with `happy-dom` for DOM simulation.

```bash
# Run all tests
bun run test

# Watch mode
bun test --watch
```

**Note**: The test setup is configured in `test-setup.ts` and preloaded via `bunfig.toml`.

## 📂 Directory Layout

```
venn-takehome/
├── public/              # Static assets
├── src/
│   ├── api/             # API calls + response types
│   │   └── onboardingApi.ts
│   ├── components/      # React components
│   │   └── OnboardingForm/
│   │       ├── OnboardingForm.tsx      # Main form component
│   │       └── OnboardingForm.test.tsx # Integration tests
│   ├── hooks/           # Custom hooks
│   │   └── useOnboardingForm.ts        # Form logic & validation
│   ├── types/           # Form field definitions
│   │   └── onboarding.ts
│   ├── App.tsx          # Root component
│   ├── index.css        # Global styles
│   └── main.tsx         # Entry point
├── bunfig.toml          # Bun configuration
├── test-setup.ts        # Test environment setup
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── package.json         # Dependencies & scripts
```