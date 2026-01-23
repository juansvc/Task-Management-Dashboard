import { describe, it, expect, beforeEach } from 'vitest'
import { useFilterStore } from './filter-store'

describe('filterStore', () => {
  beforeEach(() => {
    // Reset store to initial state before each test
    useFilterStore.setState({
      userId: null,
      status: 'all',
    })
  })

  it('should have correct initial state', () => {
    const state = useFilterStore.getState()
    expect(state.userId).toBeNull()
    expect(state.status).toBe('all')
  })

  it('should set userId filter', () => {
    useFilterStore.getState().setUserId(5)
    expect(useFilterStore.getState().userId).toBe(5)
  })

  it('should set status filter', () => {
    useFilterStore.getState().setStatus('completed')
    expect(useFilterStore.getState().status).toBe('completed')

    useFilterStore.getState().setStatus('pending')
    expect(useFilterStore.getState().status).toBe('pending')
  })

  it('should reset filters to initial state', () => {
    useFilterStore.getState().setUserId(3)
    useFilterStore.getState().setStatus('completed')

    useFilterStore.getState().resetFilters()

    const state = useFilterStore.getState()
    expect(state.userId).toBeNull()
    expect(state.status).toBe('all')
  })

  it('should allow setting userId to null', () => {
    useFilterStore.getState().setUserId(5)
    useFilterStore.getState().setUserId(null)
    expect(useFilterStore.getState().userId).toBeNull()
  })
})
