import { memo } from 'react'
import { Pencil, Trash2, CheckCircle2, Circle } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { TableCell, TableRow } from '@/components/ui/table'
import { useToggleTodoStatus } from '@/hooks'
import type { Todo, User } from '@/types'

interface TaskItemProps {
  task: Todo
  user: User | undefined
  onEdit: (task: Todo) => void
  onDelete: (task: Todo) => void
}

export const TaskItem = memo(function TaskItem({
  task,
  user,
  onEdit,
  onDelete,
}: TaskItemProps) {
  const toggleStatus = useToggleTodoStatus()

  const handleStatusChange = (checked: boolean) => {
    toggleStatus.mutate({ id: task.id, completed: checked })
  }

  return (
    <TableRow className="group transition-colors hover:bg-muted/50">
      <TableCell className="font-mono text-xs text-muted-foreground">
        #{task.id}
      </TableCell>
      <TableCell 
        className={`max-w-[300px] truncate font-medium ${task.completed ? 'text-muted-foreground line-through' : ''}`} 
        title={task.title}
      >
        {task.title}
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <Checkbox
            checked={task.completed}
            onCheckedChange={handleStatusChange}
            disabled={toggleStatus.isPending}
            aria-label={`Mark task ${task.id} as ${task.completed ? 'pending' : 'completed'}`}
            className={toggleStatus.isPending ? 'animate-pulse' : ''}
          />
          {task.completed ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
              <CheckCircle2 className="h-3 w-3" />
              Completed
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
              <Circle className="h-3 w-3" />
              Pending
            </span>
          )}
        </div>
      </TableCell>
      <TableCell>
        <span className="text-sm">{user?.name ?? 'Unknown'}</span>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(task)}
            aria-label={`Edit task ${task.id}`}
            className="h-8 w-8 hover:bg-primary/10 hover:text-primary"
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(task)}
            aria-label={`Delete task ${task.id}`}
            className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  )
})
