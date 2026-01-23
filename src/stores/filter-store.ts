import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'

type StatusFilter = 'all' | 'completed' | 'pending'

interface FilterState {
  userId: number | null
  status: StatusFilter
}

interface FilterActions {
  setUserId: (userId: number | null) => void
  setStatus: (status: StatusFilter) => void
  resetFilters: () => void
}

type FilterStore = FilterState & FilterActions

const initialState: FilterState = {
  userId: null,
  status: 'all',
}

export const useFilterStore = create<FilterStore>((set) => ({
  ...initialState,
  setUserId: (userId) => set({ userId }),
  setStatus: (status) => set({ status }),
  resetFilters: () => set(initialState),
}))

// Selectors for optimized re-renders
export const useUserId = () => useFilterStore((state) => state.userId)
export const useStatus = () => useFilterStore((state) => state.status)
export const useFilterActions = () =>
  useFilterStore(
    useShallow((state) => ({
      setUserId: state.setUserId,
      setStatus: state.setStatus,
      resetFilters: state.resetFilters,
    }))
  )
