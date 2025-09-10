import { create } from "zustand"
import { BudgetAlertEntity } from "../../entities/budget-alert.entity"

type State = {
	item: BudgetAlertEntity
	show: boolean
}

type Actions = {
	update: (state: Partial<BudgetAlertState>) => void
	closeModal: () => void
}

type BudgetAlertState = State & Actions

const initialState: State = {
	item: {} as BudgetAlertEntity,
	show: false,
}

export const useBudgetAlertStore = create<BudgetAlertState>(set => ({
	...initialState,
	update: state => set({ ...state }),
	closeModal: () => set({ show: false }),
}))
