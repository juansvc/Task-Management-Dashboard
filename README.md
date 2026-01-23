# TaskFlow - Task Management Dashboard

A modern, responsive task management dashboard built with React 18, demonstrating proficiency with modern React patterns, state management, data fetching, and UI development.

![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-5.x-red)
![Zustand](https://img.shields.io/badge/Zustand-5.x-brown)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-cyan)

## Features

- **Task List View**: Responsive table displaying 200 todos with ID, title, status, assigned user, and actions
- **Filtering**: Global filters by user and status, managed with Zustand
- **Inline Status Toggle**: Optimistic updates with rollback on failure
- **CRUD Operations**: Create, edit, and delete tasks with form validation
- **Loading States**: Skeleton components for smooth loading experience
- **Error Handling**: Comprehensive error handling with toast notifications and retry mechanisms
- **Dark Mode**: System-aware theme with manual toggle (light/dark/system)
- **Error Boundary**: Graceful error recovery with user-friendly messages

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework with TypeScript (strict mode) |
| TanStack Query | Server state management with caching |
| Zustand | Client state management for filters |
| Tailwind CSS v4 | Utility-first styling |
| shadcn/ui | Accessible UI components |
| Vite | Build tool and dev server |
| Vitest | Unit testing framework |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
git clone <your-repo>
cd <your-repo>
npm install
npm run dev
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage |

## Project Structure

```
src/
├── components/
│   ├── filters/        # Filter components (TaskFilters)
│   ├── layout/         # Layout components (Header, ThemeToggle)
│   ├── tasks/          # Task components (TaskItem, TaskList, dialogs)
│   ├── ui/             # shadcn/ui components
│   └── error-boundary.tsx
├── hooks/              # Custom React hooks (useTodos, useUsers, useTheme)
├── lib/                # Utilities (cn helper)
├── services/           # API services
├── stores/             # Zustand stores (filter-store)
├── test/               # Test utilities and setup
├── types/              # TypeScript interfaces
├── App.tsx             # Main application
└── main.tsx            # Entry point
```

## Technical Decisions

### State Management Strategy

- **Server State (TanStack Query)**: All API data (todos, users) is managed through TanStack Query for automatic caching, background refetching, and optimistic updates
- **Client State (Zustand)**: Filter state is managed with Zustand using granular selectors (`useUserId`, `useStatus`) to prevent unnecessary re-renders across 200+ task items

### Optimistic Updates

All mutations implement optimistic updates:
1. UI updates immediately before API confirms
2. Previous state is cached for rollback
3. On error: state reverts and toast notification shows
4. On success: cache invalidates for fresh data

### Render Optimization

- `TaskItem` uses `React.memo` to prevent re-renders when other tasks change
- Zustand selectors are granular - components only subscribe to needed state slices
- `useShallow` prevents infinite loops when selecting multiple values
- `useMemo` for filtered todos and users map

### Form Validation

- Validation on blur and on submit
- Minimum 3 characters for title
- Required user assignment
- Clear error messages per field
- Disabled submit during invalid/pending states

### Accessibility

- ARIA labels on all interactive elements
- Keyboard navigation support
- Screen reader friendly status announcements
- Focus management in dialogs

## API

Uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as REST API:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/todos` | GET | Fetch all todos (200 items) |
| `/todos/:id` | GET | Fetch single todo |
| `/todos` | POST | Create todo |
| `/todos/:id` | PUT | Update todo |
| `/todos/:id` | DELETE | Delete todo |
| `/users` | GET | Fetch all users |

> **Note**: JSONPlaceholder simulates CRUD operations but doesn't persist data. The app behaves as if persistence works correctly.

## Testing

The project includes unit tests covering:

- **Zustand Store**: Filter state management and actions
- **API Service**: All CRUD operations with mocked fetch
- **Components**: TaskItem rendering and interactions

Run tests:
```bash
npm test              # Run once
npm run test:watch    # Watch mode
npm run test:coverage # With coverage report
```

## Trade-offs & Assumptions

1. **No Pagination**: All 200 todos load at once for simplicity. With larger datasets, virtual scrolling or pagination would be needed.

2. **Optimistic UI**: Assumed network is generally reliable. In high-latency scenarios, could add loading indicators on individual items.

3. **Form Library**: Used controlled components with useState for form handling instead of react-hook-form to reduce dependencies while still meeting validation requirements.

4. **Theme Persistence**: Uses localStorage directly instead of a more robust solution like cookies for SSR compatibility.

## Future Improvements

With more time, I would add:

- [ ] Virtual scrolling for large lists (react-virtual)
- [ ] Drag-and-drop task reordering
- [ ] Search/filter by task title
- [ ] Bulk actions (select multiple, delete all completed)
- [ ] Keyboard shortcuts
- [ ] E2E tests with Playwright
- [ ] PWA support for offline access
- [ ] Task due dates and priority levels

## License

MIT
