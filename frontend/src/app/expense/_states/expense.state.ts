import { create } from "zustand"
import { ExpenseEntity } from "../../../entities/expense.entity"

interface ExpenseState {
	item: ExpenseEntity
	show: boolean
	isEdit: boolean
	update: (state: Partial<ExpenseState>) => void
}

export const useExpenseStore = create<ExpenseState>(set => ({
	item: {} as ExpenseEntity,
	show: false,
	isEdit: false,
	update: state => set({ ...state }),
}))
