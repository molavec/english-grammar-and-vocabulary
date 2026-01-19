# AGENTS.md - Guidelines for Agentic Coding

This document provides guidelines and commands for agentic coding agents operating within this repository. Adhering to these guidelines ensures consistency, maintainability, and compatibility with the project's ecosystem.

## 1. Build / Lint / Test Commands

This project is a Nuxt.js application. Commands are typically executed via `npm`.

### Build Commands

*   **Clean Build & Generate:** `npm run build:clean && npm run build`
    *   `npm run build:clean`: Removes the `.output` directory.
    *   `npm run build`: Compiles the application for production using `nuxt build`.
*   **Generate Static Site:** `npm run generate`
    *   Generates the static site version of the application using `nuxt generate`.

### Development & Preview Commands

*   **Development Server:** `npm run dev`
    *   Starts the development server.
*   **Preview Production Build:** `npm run preview`
    *   Locally previews the production build.

### Deployment Commands

*   **Deploy (Push):** `npm run push`
    *   Executes the deployment script (`deploy.mjs`).
*   **Dry Run Deploy:** `npm run push:dry-run`
    *   Executes the deployment script in dry-run mode.
*   **Full Build & Deploy:** `npm run push:full`
    *   Performs a clean build, builds the application, and then executes the deployment script.

### Linting Commands

No explicit linting scripts were found in `package.json` or standard configuration files (`.eslintrc*`, `prettier.config.*`).

*   **Recommended Action:** If linting errors are encountered, investigate if ESLint or Prettier are configured implicitly (e.g., via editor extensions or Nuxt modules). A standard command for linting might be `npm run lint`, but this script does not currently exist. If you introduce new linting rules or tools, ensure they are added to `package.json` scripts.

### Test Commands

No explicit test scripts were found in `package.json` or standard test file patterns (`.test.ts`, `.spec.ts`). This project does not appear to have a dedicated test suite configured.

*   **Recommended Action:** If testing is to be introduced, consider using a framework like Vitest, which is commonly used with Nuxt 3. A standard command for running tests might be `npm run test`, but this script does not currently exist. For running a single test file, the command would depend on the chosen test runner (e.g., `vitest path/to/your/test.spec.ts`).

## 2. Code Style Guidelines

Based on the project's `nuxt.config.ts` and `package.json` indicating a Nuxt 3 (Vue 3, TypeScript) project, the following guidelines are recommended.

### General Principles

*   **Consistency:** Always prioritize consistency with existing code. If a pattern deviates from these guidelines but is prevalent in the codebase, follow the existing pattern.
*   **Readability:** Write clear, concise, and easily understandable code.
*   **Maintainability:** Design code that is easy to modify and extend.

### Imports

*   **Order:** Group imports by type:
    1.  Node.js built-in modules
    2.  External dependencies
    3.  Vue/Nuxt-specific imports
    4.  Internal components, utilities, and assets
*   **Paths:** Use absolute paths for project-level imports where appropriate (e.g., `@/components/MyComponent.vue`). Use relative paths for sibling or child modules.
*   **Typing:** Import types explicitly where needed.

### Formatting

While no explicit formatter configuration was found, adhere to common JavaScript/TypeScript formatting:

*   **Indentation:** 2 spaces (soft tabs).
*   **Quotes:** Single quotes for strings.
*   **Semicolons:** Omit semicolons where JavaScript's Automatic Semicolon Insertion (ASI) correctly handles them (Vue style).
*   **Trailing Commas:** Use trailing commas for multi-line arrays and objects.

### Types (TypeScript)

*   **Strict Typing:** Leverage TypeScript's type system extensively. Use interfaces and types for props, state, and complex objects.
*   **Explicit Types:** Explicitly declare types for function arguments, return values, and variables unless type inference is clear and unambiguous.
*   **Any:** Avoid using `any` type unless absolutely necessary (e.g., for third-party libraries without type definitions, with a clear explanation).

### Naming Conventions

*   **Variables & Functions:** `camelCase` (e.g., `myVariable`, `calculateTotal`).
*   **Components:** `PascalCase` for component filenames and names (e.g., `MyComponent.vue`, `MyComponent`). Use `kebab-case` when referencing them in templates (e.g., `<my-component>`).
*   **Files:** `kebab-case` for most filenames (e.g., `my-utility-function.ts`). `PascalCase` for component files.
*   **Constants:** `SCREAMING_SNAKE_CASE` for global constants.

### Error Handling

*   **Asynchronous Operations:** Use `try...catch` blocks for asynchronous operations (e.g., API calls) to gracefully handle errors.
*   **Validation:** Implement input validation at appropriate layers (forms, API requests).
*   **User Feedback:** Provide clear and informative error messages to the user.
*   **Logging:** Use `console.error` or a dedicated logging service for significant errors.

### Vue/Nuxt Specifics

*   **Component Structure:** Organize components logically, following best practices for single-file components (`.vue`).
*   **Props:** Define props explicitly with types and default values.
*   **State Management:** Utilize Nuxt's built-in state management solutions (e.g., `useState`) or consider Pinia for more complex global state.
*   **Lifecycle Hooks:** Use appropriate lifecycle hooks for side effects and component management.

## 3. Cursor / Copilot Rules

No explicit Cursor rules (`.cursor/rules/`) or Copilot instructions (`.github/copilot-instructions.md`) were found in this repository. Agents should rely on the general code style guidelines provided above.

---
*This AGENTS.md file was generated by an agent. If you find discrepancies or have suggestions for improvement, please update it accordingly.*
