# TaskFlow - Task Management Dashboard

A modern task management dashboard built with React 18, TypeScript, TanStack Query, Zustand, Tailwind CSS, and shadcn/ui.

## Tech Stack

- **React 18** with TypeScript (strict mode)
- **TanStack Query** for data fetching and caching
- **Zustand** for global state management
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **Vite** for development and building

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

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage

## Project Structure

```
src/
├── components/     # UI components
├── hooks/          # Custom React hooks
├── lib/            # Utilities and configurations
├── services/       # API services
├── stores/         # Zustand stores
├── types/          # TypeScript interfaces
└── App.tsx         # Main application component
```

## Features

- [ ] Task list with filtering
- [ ] Create/Edit/Delete tasks
- [ ] Inline status toggle with optimistic updates
- [ ] User assignment
- [ ] Loading skeletons
- [ ] Error handling with toasts
- [ ] Dark mode support
- [ ] Responsive design

## API

Uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as REST API:
- `GET /todos` - Fetch all todos
- `GET /todos/:id` - Fetch single todo
- `POST /todos` - Create todo
- `PUT /todos/:id` - Update todo
- `DELETE /todos/:id` - Delete todo
- `GET /users` - Fetch all users

## Technical Decisions

*To be documented as development progresses*

## License

MIT
