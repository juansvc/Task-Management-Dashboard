import { useState } from 'react'
import { Plus, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TaskFormDialog } from '@/components/tasks'
import { ThemeToggle } from './theme-toggle'

export function Header() {
  const [isCreateOpen, setIsCreateOpen] = useState(false)

  return (
    <header className="border-b bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 dark:from-primary/10 dark:via-primary/20 dark:to-primary/10">
      <div className="container mx-auto flex items-center justify-between px-4 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">TaskFlow</h1>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Manage your tasks efficiently
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Button onClick={() => setIsCreateOpen(true)} className="shadow-md">
            <Plus className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">New Task</span>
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
