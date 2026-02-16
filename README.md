# Intern Task Board

A production-quality Kanban Task Board application built with React, TypeScript, and Tailwind CSS. This application demonstrates modern frontend best practices, state management using Zustand, drag-and-drop functionality, and persistent storage.

## Features

- **Authentication System**: Static login flow with credential validation and "Remember Me" persistence.
- **Kanban Board**: Drag-and-drop tasks between "Todo", "In Progress", and "Done" columns.
- **Task Management**: Create, edit, and delete tasks with validation.
- **Filtering & Sorting**: Search tasks by title, filter by priority, and sort by date.
- **Activity Log**: Real-time tracking of user actions (Create, Move, Edit, Delete).
- **Persistence**: All state is saved to LocalStorage, surviving page reloads.
- **Responsive Design**: Fully responsive layout optimized for desktop and mobile.

## Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Drag & Drop**: @dnd-kit/core, @dnd-kit/sortable
- **Icons**: Lucide React
- **Routing**: React Router DOM (HashRouter)
- **Tooling**: Vite (assumed environment)

## Setup Instructions

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
    *Note: Ensure `uuid`, `lucide-react`, `zustand`, `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `react-router-dom` are installed.*

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Build for Production**:
    ```bash
    npm run build
    ```

## Authentication

Use the following hardcoded credentials to log in:
- **Email**: `intern@demo.com`
- **Password**: `intern123`

The application uses `localStorage` to simulate a persistent session if "Remember Me" is checked. Otherwise, session state is cleared on browser close (simulated via implementation detail).

## State Management

The application uses **Zustand** for global state management:

1.  **useAuthStore**: Manages authentication status and user information.
2.  **useTaskStore**: Manages the list of tasks, activity logs, and filter settings. It also handles the logic for writing changes to `localStorage` automatically.

## Storage Strategy

We use `localStorage` to persist:
- `intern-task-board-auth`: User session data.
- `intern-task-board-tasks`: Array of task objects.
- `intern-task-board-logs`: Array of recent activity logs.

## Deployment

This project is ready for deployment on **Vercel** or **Netlify**.

**Vercel/Netlify Steps:**
1.  Push code to a Git repository.
2.  Import the repository into Vercel/Netlify.
3.  Set the Build Command to `npm run build`.
4.  Set the Output Directory to `dist`.
5.  Deploy.

*Note: Since this uses `HashRouter`, no special redirect configuration is needed for client-side routing on static hosts.*