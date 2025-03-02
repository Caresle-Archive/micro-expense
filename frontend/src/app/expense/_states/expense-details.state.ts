import { create } from "zustand"
import { ExpenseEntity } from "../../../entities/expense.entity"

interface ExpenseState {
	item: ExpenseEntity
	show: boolean
	update: (state: Partial<ExpenseState>) => void
}

export const useExpenseDetailsStore = create<ExpenseState>(set => ({
	item: {} as ExpenseEntity,
	show: false,
	update: state => set({ ...state }),
}))
