import { create } from "zustand"
import { ExpenseEntity } from "../../../entities/expense.entity"

interface ExpenseState {
	item: ExpenseEntity
	showShoppingList: boolean
	show: boolean
	isEdit: boolean
	update: (state: Partial<ExpenseState>) => void
}

export const useExpenseStore = create<ExpenseState>(set => ({
	item: {} as ExpenseEntity,
	show: false,
	showShoppingList: false,
	isEdit: false,
	update: state => set({ ...state }),
}))
