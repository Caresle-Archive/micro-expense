import { create } from "zustand"

interface CategoryDeleteState {
	item: unknown
	show: boolean
	update: (state: Partial<CategoryDeleteState>) => void
}

export const useCateogryDeleteStore = create<CategoryDeleteState>(set => ({
	item: {},
	show: false,
	update: state => set({ ...state }),
}))
