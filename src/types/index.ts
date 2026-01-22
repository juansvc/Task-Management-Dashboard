export interface Todo {
  id: number
  title: string
  completed: boolean
  userId: number
}

export interface User {
  id: number
  name: string
  username: string
  email: string
}

export interface CreateTodoInput {
  title: string
  userId: number
  completed?: boolean
}

export interface UpdateTodoInput {
  id: number
  title?: string
  userId?: number
  completed?: boolean
}
