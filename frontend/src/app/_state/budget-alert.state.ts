import { create } from "zustand"
import { BudgetAlertEntity } from "../../entities/budget-alert.entity"

type State = {
	item: BudgetAlertEntity
	isEdit: boolean
	show: boolean
	errors: Partial<Record<keyof Omit<BudgetAlertEntity, "id">, string[]>>
}

type Actions = {
	update: (state: Partial<BudgetAlertState>) => void
	closeModal: () => void
}

type BudgetAlertState = State & Actions

const initialState: State = {
	item: {} as BudgetAlertEntity,
	isEdit: false,
	show: false,
	errors: {},
}

export const useBudgetAlertStore = create<BudgetAlertState>(set => ({
	...initialState,
	update: state => set({ ...state }),
	closeModal: () => set({ show: false, isEdit: false, errors: {} }),
}))
