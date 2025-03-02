import { create } from "zustand"
import { ExpenseEntity } from "../../../entities/expense.entity"

interface ExpenseDeleteState {
	item: ExpenseEntity
	show: boolean
	update: (state: Partial<ExpenseDeleteState>) => void
}

export const useExpenseDeleteStore = create<ExpenseDeleteState>(set => ({
	item: {} as ExpenseEntity,
	show: false,
	update: state => set({ ...state }),
}))
