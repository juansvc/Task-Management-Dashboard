import { useMemo, useState, useCallback } from 'react'
import { RefreshCw, AlertCircle, SearchX } from 'lucide-react'
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useTodos, useUsers } from '@/hooks'
import { useUserId, useStatus, useFilterActions } from '@/stores/filter-store'
import { TaskItem } from './task-item'
import { TaskListSkeleton } from './task-list-skeleton'
import { TaskFormDialog } from './task-form-dialog'
import { DeleteTaskDialog } from './delete-task-dialog'
import type { Todo } from '@/types'

export function TaskList() {
  const { data: todos, isLoading, isError, refetch } = useTodos()
  const { data: users } = useUsers()
  const userId = useUserId()
  const status = useStatus()
  const { resetFilters } = useFilterActions()

  const [editingTask, setEditingTask] = useState<Todo | null>(null)
  const [deletingTask, setDeletingTask] = useState<Todo | null>(null)

  const usersMap = useMemo(() => {
    if (!users) return new Map()
    return new Map(users.map((user) => [user.id, user]))
  }, [users])

  const filteredTodos = useMemo(() => {
    if (!todos) return []

    return todos.filter((todo) => {
      if (userId !== null && todo.userId !== userId) return false
      if (status === 'completed' && !todo.completed) return false
      if (status === 'pending' && todo.completed) return false
      return true
    })
  }, [todos, userId, status])

  const hasActiveFilters = userId !== null || status !== 'all'

  const handleEdit = useCallback((task: Todo) => {
    setEditingTask(task)
  }, [])

  const handleDelete = useCallback((task: Todo) => {
    setDeletingTask(task)
  }, [])

  const handleCloseEdit = useCallback(() => {
    setEditingTask(null)
  }, [])

  const handleCloseDelete = useCallback(() => {
    setDeletingTask(null)
  }, [])

  if (isError) {
    return (
      <Card className="border-destructive/50">
        <CardContent className="flex flex-col items-center justify-center gap-4 py-12">
          <div className="rounded-full bg-destructive/10 p-3">
            <AlertCircle className="h-8 w-8 text-destructive" />
          </div>
          <div className="text-center">
            <p className="font-medium text-destructive">Failed to load tasks</p>
            <p className="text-sm text-muted-foreground">Please check your connection and try again</p>
          </div>
          <Button onClick={() => refetch()} variant="outline">
            <RefreshCw className="mr-2 h-4 w-4" />
            Retry
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <div className="overflow-hidden rounded-lg border bg-card shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[80px] font-semibold">ID</TableHead>
              <TableHead className="font-semibold">Title</TableHead>
              <TableHead className="w-[160px] font-semibold">Status</TableHead>
              <TableHead className="w-[180px] font-semibold">Assigned To</TableHead>
              <TableHead className="w-[100px] font-semibold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TaskListSkeleton count={10} />
            ) : filteredTodos.length === 0 ? (
              <TableRow>
                <td colSpan={5} className="p-0">
                  <div className="flex flex-col items-center justify-center gap-3 py-16">
                    <div className="rounded-full bg-muted p-3">
                      <SearchX className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div className="text-center">
                      <p className="font-medium">No tasks found</p>
                      <p className="text-sm text-muted-foreground">
                        {hasActiveFilters
                          ? 'Try adjusting your filters'
                          : 'Create a new task to get started'}
                      </p>
                    </div>
                    {hasActiveFilters && (
                      <Button variant="outline" size="sm" onClick={resetFilters}>
                        Clear filters
                      </Button>
                    )}
                  </div>
                </td>
              </TableRow>
            ) : (
              filteredTodos.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  user={usersMap.get(task.userId)}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing <span className="font-medium text-foreground">{filteredTodos.length}</span> of{' '}
          <span className="font-medium text-foreground">{todos?.length ?? 0}</span> tasks
        </span>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={resetFilters} className="h-7 text-xs">
            Clear all filters
          </Button>
        )}
      </div>

      <TaskFormDialog
        open={editingTask !== null}
        onOpenChange={handleCloseEdit}
        task={editingTask}
      />

      <DeleteTaskDialog
        open={deletingTask !== null}
        onOpenChange={handleCloseDelete}
        task={deletingTask}
      />
    </>
  )
}
