import type { Todo, User, CreateTodoInput, UpdateTodoInput } from '@/types'

const BASE_URL = 'https://jsonplaceholder.typicode.com'

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`)
  }
  return response.json() as Promise<T>
}

export const api = {
  todos: {
    getAll: async (): Promise<Todo[]> => {
      const response = await fetch(`${BASE_URL}/todos`)
      return handleResponse<Todo[]>(response)
    },

    getById: async (id: number): Promise<Todo> => {
      const response = await fetch(`${BASE_URL}/todos/${id}`)
      return handleResponse<Todo>(response)
    },

    create: async (input: CreateTodoInput): Promise<Todo> => {
      const response = await fetch(`${BASE_URL}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...input,
          completed: input.completed ?? false,
        }),
      })
      return handleResponse<Todo>(response)
    },

    update: async (input: UpdateTodoInput): Promise<Todo> => {
      const response = await fetch(`${BASE_URL}/todos/${input.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
      return handleResponse<Todo>(response)
    },

    delete: async (id: number): Promise<void> => {
      const response = await fetch(`${BASE_URL}/todos/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`)
      }
    },
  },

  users: {
    getAll: async (): Promise<User[]> => {
      const response = await fetch(`${BASE_URL}/users`)
      return handleResponse<User[]>(response)
    },
  },
}
