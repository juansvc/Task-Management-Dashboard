import { describe, it, expect, vi, beforeEach } from 'vitest'
import { api } from './api'

describe('API Service', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  describe('todos.getAll', () => {
    it('should fetch all todos', async () => {
      const mockTodos = [
        { id: 1, title: 'Test Todo', completed: false, userId: 1 },
        { id: 2, title: 'Another Todo', completed: true, userId: 2 },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockTodos),
      })

      const result = await api.todos.getAll()

      expect(fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/todos')
      expect(result).toEqual(mockTodos)
    })

    it('should throw error on failed request', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      })

      await expect(api.todos.getAll()).rejects.toThrow('API Error: 500 Internal Server Error')
    })
  })

  describe('todos.create', () => {
    it('should create a new todo', async () => {
      const newTodo = { title: 'New Todo', userId: 1, completed: false }
      const createdTodo = { id: 201, ...newTodo }

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(createdTodo),
      })

      const result = await api.todos.create(newTodo)

      expect(fetch).toHaveBeenCalledWith(
        'https://jsonplaceholder.typicode.com/todos',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newTodo),
        }
      )
      expect(result).toEqual(createdTodo)
    })

    it('should default completed to false if not provided', async () => {
      const input = { title: 'New Todo', userId: 1 }

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ id: 201, ...input, completed: false }),
      })

      await api.todos.create(input)

      expect(fetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          body: JSON.stringify({ ...input, completed: false }),
        })
      )
    })
  })

  describe('todos.update', () => {
    it('should update an existing todo', async () => {
      const updatedTodo = { id: 1, title: 'Updated Title', completed: true }

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(updatedTodo),
      })

      const result = await api.todos.update(updatedTodo)

      expect(fetch).toHaveBeenCalledWith(
        'https://jsonplaceholder.typicode.com/todos/1',
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedTodo),
        }
      )
      expect(result).toEqual(updatedTodo)
    })
  })

  describe('todos.delete', () => {
    it('should delete a todo', async () => {
      global.fetch = vi.fn().mockResolvedValue({ ok: true })

      await expect(api.todos.delete(1)).resolves.not.toThrow()

      expect(fetch).toHaveBeenCalledWith(
        'https://jsonplaceholder.typicode.com/todos/1',
        { method: 'DELETE' }
      )
    })

    it('should throw error on failed deletion', async () => {
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
        statusText: 'Not Found',
      })

      await expect(api.todos.delete(999)).rejects.toThrow('API Error: 404 Not Found')
    })
  })

  describe('users.getAll', () => {
    it('should fetch all users', async () => {
      const mockUsers = [
        { id: 1, name: 'John Doe', username: 'johnd', email: 'john@example.com' },
      ]

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockUsers),
      })

      const result = await api.users.getAll()

      expect(fetch).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/users')
      expect(result).toEqual(mockUsers)
    })
  })
})
