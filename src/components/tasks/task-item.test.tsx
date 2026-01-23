import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@/test/test-utils'
import userEvent from '@testing-library/user-event'
import { TaskItem } from './task-item'
import type { Todo, User } from '@/types'

// Mock the hooks
vi.mock('@/hooks', () => ({
  useToggleTodoStatus: () => ({
    mutate: vi.fn(),
    isPending: false,
  }),
}))

describe('TaskItem', () => {
  const mockTask: Todo = {
    id: 1,
    title: 'Test Task Title',
    completed: false,
    userId: 1,
  }

  const mockUser: User = {
    id: 1,
    name: 'John Doe',
    username: 'johnd',
    email: 'john@example.com',
  }

  const mockOnEdit = vi.fn()
  const mockOnDelete = vi.fn()

  const renderTaskItem = (task = mockTask, user: User | undefined = mockUser) => {
    return render(
      <table>
        <tbody>
          <TaskItem
            task={task}
            user={user}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    )
  }

  it('should render task id', () => {
    renderTaskItem()
    expect(screen.getByText('#1')).toBeInTheDocument()
  })

  it('should render task title', () => {
    renderTaskItem()
    expect(screen.getByText('Test Task Title')).toBeInTheDocument()
  })

  it('should render user name', () => {
    renderTaskItem()
    expect(screen.getByText('John Doe')).toBeInTheDocument()
  })

  it('should show Unknown when user is undefined', () => {
    render(
      <table>
        <tbody>
          <TaskItem
            task={mockTask}
            user={undefined}
            onEdit={mockOnEdit}
            onDelete={mockOnDelete}
          />
        </tbody>
      </table>
    )
    expect(screen.getByText('Unknown')).toBeInTheDocument()
  })

  it('should display pending badge for incomplete tasks', () => {
    renderTaskItem({ ...mockTask, completed: false })
    expect(screen.getByText('Pending')).toBeInTheDocument()
  })

  it('should display completed badge for complete tasks', () => {
    renderTaskItem({ ...mockTask, completed: true })
    expect(screen.getByText('Completed')).toBeInTheDocument()
  })

  it('should call onEdit when edit button is clicked', async () => {
    const user = userEvent.setup()
    renderTaskItem()
    
    const editButton = screen.getByRole('button', { name: /edit task 1/i })
    await user.click(editButton)
    
    expect(mockOnEdit).toHaveBeenCalledWith(mockTask)
  })

  it('should call onDelete when delete button is clicked', async () => {
    const user = userEvent.setup()
    renderTaskItem()
    
    const deleteButton = screen.getByRole('button', { name: /delete task 1/i })
    await user.click(deleteButton)
    
    expect(mockOnDelete).toHaveBeenCalledWith(mockTask)
  })

  it('should have accessible checkbox for status toggle', () => {
    renderTaskItem()
    const checkbox = screen.getByRole('checkbox', { name: /mark task 1 as completed/i })
    expect(checkbox).toBeInTheDocument()
  })
})
