import { useMemo, useState, useCallback } from 'react'
import { RefreshCw } from 'lucide-react'
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { useTodos, useUsers } from '@/hooks'
import { useUserId, useStatus } from '@/stores/filter-store'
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
      <div className="flex flex-col items-center justify-center gap-4 py-12">
        <p className="text-destructive">Failed to load tasks</p>
        <Button onClick={() => refetch()} variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Retry
        </Button>
      </div>
    )
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead className="w-[160px]">Status</TableHead>
              <TableHead className="w-[180px]">Assigned To</TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TaskListSkeleton count={10} />
            ) : filteredTodos.length === 0 ? (
              <TableRow>
                <td colSpan={5} className="h-24 text-center text-muted-foreground">
                  No tasks found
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

      <div className="mt-4 text-sm text-muted-foreground">
        Showing {filteredTodos.length} of {todos?.length ?? 0} tasks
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
