import { create } from "zustand"

interface ExpenseState {
	item: unknown
	show: boolean
	isEdit: boolean
	update: (state: Partial<ExpenseState>) => void
}

export const useExpenseStore = create<ExpenseState>(set => ({
	item: {},
	show: false,
	isEdit: false,
	update: state => set({ ...state }),
}))
