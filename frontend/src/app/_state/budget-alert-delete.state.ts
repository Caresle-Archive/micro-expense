import { create } from "zustand"
import { BudgetAlertEntity } from "../../entities/budget-alert.entity"

type State = {
	item: BudgetAlertEntity
	show: boolean
}

type Actions = {
	update: (state: Partial<BudgetAlertDeleteState>) => void
	closeModal: () => void
}

type BudgetAlertDeleteState = State & Actions

const initialState: State = {
	item: {} as BudgetAlertEntity,
	show: false,
}

export const useBudgetAlertDeleteStore = create<BudgetAlertDeleteState>(
	set => ({
		...initialState,
		update: state => set({ ...state }),
		closeModal: () => set({ show: false }),
	})
)
