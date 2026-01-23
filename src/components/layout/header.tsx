import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TaskFormDialog } from '@/components/tasks'
import { ThemeToggle } from './theme-toggle'

export function Header() {
  const [isCreateOpen, setIsCreateOpen] = useState(false)

  return (
    <header className="border-b bg-card">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">TaskFlow</h1>
          <p className="text-sm text-muted-foreground">
            Manage your tasks efficiently
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button onClick={() => setIsCreateOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            New Task
          </Button>
        </div>
      </div>

      <TaskFormDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
      />
    </header>
  )
}
