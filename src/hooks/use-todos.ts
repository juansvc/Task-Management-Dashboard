import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { api } from '@/services/api'
import type { Todo, UpdateTodoInput } from '@/types'

export const todoKeys = {
  all: ['todos'] as const,
  detail: (id: number) => ['todos', id] as const,
}

export function useTodos() {
  return useQuery({
    queryKey: todoKeys.all,
    queryFn: api.todos.getAll,
  })
}

export function useTodo(id: number) {
  return useQuery({
    queryKey: todoKeys.detail(id),
    queryFn: () => api.todos.getById(id),
  })
}

export function useCreateTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: api.todos.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all })
      toast.success('Task created successfully')
    },
    onError: () => {
      toast.error('Failed to create task')
    },
  })
}

export function useUpdateTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: api.todos.update,
    onMutate: async (updatedTodo: UpdateTodoInput) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.all })
      const previousTodos = queryClient.getQueryData<Todo[]>(todoKeys.all)

      queryClient.setQueryData<Todo[]>(todoKeys.all, (old) =>
        old?.map((todo) =>
          todo.id === updatedTodo.id ? { ...todo, ...updatedTodo } : todo
        )
      )

      return { previousTodos }
    },
    onError: (_err, _updatedTodo, context) => {
      if (context?.previousTodos) {
        queryClient.setQueryData(todoKeys.all, context.previousTodos)
      }
      toast.error('Failed to update task')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all })
    },
    onSuccess: () => {
      toast.success('Task updated successfully')
    },
  })
}

export function useDeleteTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: api.todos.delete,
    onMutate: async (deletedId: number) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.all })
      const previousTodos = queryClient.getQueryData<Todo[]>(todoKeys.all)

      queryClient.setQueryData<Todo[]>(todoKeys.all, (old) =>
        old?.filter((todo) => todo.id !== deletedId)
      )

      return { previousTodos }
    },
    onError: (_err, _deletedId, context) => {
      if (context?.previousTodos) {
        queryClient.setQueryData(todoKeys.all, context.previousTodos)
      }
      toast.error('Failed to delete task')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all })
    },
    onSuccess: () => {
      toast.success('Task deleted successfully')
    },
  })
}

export function useToggleTodoStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, completed }: { id: number; completed: boolean }) =>
      api.todos.update({ id, completed }),
    onMutate: async ({ id, completed }) => {
      await queryClient.cancelQueries({ queryKey: todoKeys.all })
      const previousTodos = queryClient.getQueryData<Todo[]>(todoKeys.all)

      queryClient.setQueryData<Todo[]>(todoKeys.all, (old) =>
        old?.map((todo) =>
          todo.id === id ? { ...todo, completed } : todo
        )
      )

      return { previousTodos }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTodos) {
        queryClient.setQueryData(todoKeys.all, context.previousTodos)
      }
      toast.error('Failed to update task status')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all })
    },
  })
}
