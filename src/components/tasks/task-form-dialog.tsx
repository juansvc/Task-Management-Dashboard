import { useEffect, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useCreateTodo, useUpdateTodo, useUsers } from '@/hooks'
import type { Todo } from '@/types'

interface TaskFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  task?: Todo | null
}

interface FormErrors {
  title?: string
  userId?: string
}

export function TaskFormDialog({ open, onOpenChange, task }: TaskFormDialogProps) {
  const { data: users } = useUsers()
  const createTodo = useCreateTodo()
  const updateTodo = useUpdateTodo()

  const isEditing = task !== null && task !== undefined
  const isPending = createTodo.isPending || updateTodo.isPending

  const [title, setTitle] = useState('')
  const [userId, setUserId] = useState<string>('')
  const [completed, setCompleted] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (open) {
      if (task) {
        setTitle(task.title)
        setUserId(String(task.userId))
        setCompleted(task.completed)
      } else {
        setTitle('')
        setUserId('')
        setCompleted(false)
      }
      setErrors({})
      setTouched({})
    }
  }, [open, task])

  const validate = (): boolean => {
    const newErrors: FormErrors = {}

    if (!title.trim()) {
      newErrors.title = 'Title is required'
    } else if (title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters'
    }

    if (!userId) {
      newErrors.userId = 'User assignment is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    validate()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setTouched({ title: true, userId: true })

    if (!validate()) return

    if (isEditing) {
      updateTodo.mutate(
        {
          id: task.id,
          title: title.trim(),
          userId: Number(userId),
          completed,
        },
        {
          onSuccess: () => onOpenChange(false),
        }
      )
    } else {
      createTodo.mutate(
        {
          title: title.trim(),
          userId: Number(userId),
          completed,
        },
        {
          onSuccess: () => onOpenChange(false),
        }
      )
    }
  }

  const isValid = title.trim().length >= 3 && userId !== ''

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Task' : 'Create Task'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => {
                const newValue = e.target.value
                setTitle(newValue)
                // Clear error when user types valid input
                if (newValue.trim().length >= 3) {
                  setErrors((prev) => ({ ...prev, title: undefined }))
                }
              }}
              onBlur={() => handleBlur('title')}
              placeholder="Enter task title..."
              disabled={isPending}
              aria-invalid={touched.title && !!errors.title}
              aria-describedby={errors.title ? 'title-error' : undefined}
            />
            {touched.title && errors.title && (
              <p id="title-error" className="text-sm text-destructive">
                {errors.title}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="user">Assign To</Label>
            <Select
              value={userId}
              onValueChange={(value) => {
                setUserId(value)
                // Clear error when user selects a value
                if (value) {
                  setErrors((prev) => ({ ...prev, userId: undefined }))
                }
              }}
              disabled={isPending}
            >
              <SelectTrigger
                id="user"
                aria-invalid={touched.userId && !!errors.userId}
              >
                <SelectValue placeholder="Select a user" />
              </SelectTrigger>
              <SelectContent>
                {users?.map((user) => (
                  <SelectItem key={user.id} value={String(user.id)}>
                    {user.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {touched.userId && errors.userId && (
              <p className="text-sm text-destructive">{errors.userId}</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="completed"
              checked={completed}
              onCheckedChange={(checked) => setCompleted(checked === true)}
              disabled={isPending}
            />
            <Label htmlFor="completed" className="cursor-pointer">
              Mark as completed
            </Label>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={!isValid || isPending}>
              {isPending ? 'Saving...' : isEditing ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
