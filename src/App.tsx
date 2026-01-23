import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Header, DemoCrashButton } from '@/components/layout'
import { TaskFilters } from '@/components/filters'
import { TaskStats } from '@/components/stats'
import { TaskList } from '@/components/tasks'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto space-y-6 px-4 py-6">
          <TaskStats />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-semibold">Task List</h2>
            <TaskFilters />
          </div>
          <TaskList />
        </main>
        <DemoCrashButton />
      </div>
    </QueryClientProvider>
  )
}

export default App
