import { create } from "zustand"

interface CategoryState {
	item: unknown
	show: boolean
	isEdit: boolean
	update: (state: Partial<CategoryState>) => void
}

export const useCateogryStore = create<CategoryState>(set => ({
	item: {},
	show: false,
	isEdit: false,
	update: state => set({ ...state }),
}))
