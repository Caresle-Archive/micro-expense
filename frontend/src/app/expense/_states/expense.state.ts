import { create } from "zustand"
import { ExpenseEntity } from "../../../entities/expense.entity"
import { SpecialCategoryTypes } from "../../../constants/special_categories"

interface ExpenseState {
	item: ExpenseEntity
	optionsModalShow: { view: SpecialCategoryTypes | null; show: boolean }
	show: boolean
	isEdit: boolean
	update: (state: Partial<ExpenseState>) => void
}

export const useExpenseStore = create<ExpenseState>(set => ({
	item: {} as ExpenseEntity,
	show: false,
	isEdit: false,
	update: state => set({ ...state }),
	optionsModalShow: {
		view: null,
		show: false,
	},
}))
