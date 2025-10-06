> **Nota**: Todas as interações, comentários de código e texto voltado para o usuário devem ser em Português do Brasil (pt-BR).

# AI Development Rules

This document outlines the technical stack and conventions to be followed by the AI assistant when developing this application.

## Tech Stack

This is a modern web application built with the following technologies:

*   **Framework**: React with TypeScript for building a type-safe, component-based user interface.
*   **Build Tool**: Vite for a fast and modern development experience.
*   **Styling**: Tailwind CSS for a utility-first approach to styling. All styling should be done via Tailwind classes.
*   **Component Library**: shadcn/ui is the primary source for UI components like buttons, cards, inputs, etc.
*   **Icons**: Lucide React for all icons used throughout the application.
*   **Routing**: React Router for handling all client-side navigation and defining application routes.
*   **Backend-as-a-Service**: Supabase will be used for any features requiring a database, authentication, or storage.

## Library Usage Rules

To maintain consistency and quality, please adhere to the following rules:

1.  **Styling**:
    *   **ALWAYS** use Tailwind CSS utility classes for styling.
    *   Do **NOT** write custom CSS in `.css` files unless it's for base global styles or complex, shared animations that cannot be achieved with Tailwind.
    *   Ensure all components are responsive by using Tailwind's responsive modifiers (e.g., `md:`, `lg:`).

2.  **Components**:
    *   **ALWAYS** prefer using pre-built components from the `shadcn/ui` library where available.
    *   When custom components are needed, create them as small, single-purpose files inside the `src/components/` directory.
    *   Do **NOT** add multiple component definitions within a single file.

3.  **Icons**:
    *   Use icons exclusively from the `lucide-react` library. This ensures visual consistency.

4.  **Routing**:
    *   All application routes must be defined in `src/App.tsx` using `react-router-dom`.
    *   Route components (pages) should be located in the `src/pages/` directory.

5.  **Backend and Data**:
    *   For any features that require a backend (like user authentication, saving data, etc.), you must propose and use **Supabase**.
    *   All interactions with the Supabase backend should be handled through the official Supabase client library.

6.  **User Notifications**:
    *   Use a toast component (from `shadcn/ui` which uses `react-hot-toast`) to provide non-blocking feedback to the user after actions (e.g., "Note saved successfully!").