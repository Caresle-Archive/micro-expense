import { create } from "zustand"

interface ExpenseDeleteState {
	item: unknown
	show: boolean
	update: (state: Partial<ExpenseDeleteState>) => void
}

export const useExpenseDeleteStore = create<ExpenseDeleteState>(set => ({
	item: {},
	show: false,
	update: state => set({ ...state }),
}))
