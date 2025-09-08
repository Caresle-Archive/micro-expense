import { create } from "zustand"
import { ExpenseEntity } from "../../../entities/expense.entity"
import { SpecialCategoryTypes } from "../../../constants/special_categories"

type State = {
	item: ExpenseEntity
	show: boolean
	isEdit: boolean
	errors: Partial<Record<keyof Omit<ExpenseEntity, "id">, string[]>>
	optionsModalShow: { view: SpecialCategoryTypes | null; show: boolean }
}

type Actions = {
	update: (state: Partial<ExpenseState>) => void
	closeModal: () => void
}

type ExpenseState = State & Actions

const initialState: State = {
	item: {} as ExpenseEntity,
	show: false,
	isEdit: false,
	errors: {},
	optionsModalShow: {
		view: null,
		show: false,
	},
}

export const useExpenseStore = create<ExpenseState>(set => ({
	...initialState,
	update: state => set({ ...state }),
	closeModal: () => set({ show: false, isEdit: false }),
}))
