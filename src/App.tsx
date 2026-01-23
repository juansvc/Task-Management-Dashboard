import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Header } from '@/components/layout'
import { TaskFilters } from '@/components/filters'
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
        <main className="container mx-auto px-4 py-6">
          <div className="mb-6">
            <TaskFilters />
          </div>
          <TaskList />
        </main>
      </div>
    </QueryClientProvider>
  )
}

export default App
