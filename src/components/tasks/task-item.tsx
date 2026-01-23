import { memo } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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
    <TableRow>
      <TableCell className="font-medium text-muted-foreground">
        #{task.id}
      </TableCell>
      <TableCell className="max-w-[300px] truncate" title={task.title}>
        {task.title}
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <Checkbox
            checked={task.completed}
            onCheckedChange={handleStatusChange}
            disabled={toggleStatus.isPending}
            aria-label={`Mark task ${task.id} as ${task.completed ? 'pending' : 'completed'}`}
          />
          <Badge variant={task.completed ? 'default' : 'secondary'}>
            {task.completed ? 'Completed' : 'Pending'}
          </Badge>
        </div>
      </TableCell>
      <TableCell>{user?.name ?? 'Unknown'}</TableCell>
      <TableCell>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(task)}
            aria-label={`Edit task ${task.id}`}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(task)}
            aria-label={`Delete task ${task.id}`}
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  )
})
