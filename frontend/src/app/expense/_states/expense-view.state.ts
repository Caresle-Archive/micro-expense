import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

export enum ExpenseView {
	Expenses = "expenses",
	Reports = "reports",
	Wallets = "wallets",
}

export enum ExpensesDisplayTypes {
	Cards = "cards",
	Table = "table",
}

export enum ExpensesTimeFrameTypes {
	Month = "month",
	Quarter = "quarter",
	Year = "year",
}

export interface ExpenseViewState {
	view: ExpenseView
	displayType: ExpensesDisplayTypes
	timeFrame: ExpensesTimeFrameTypes
	update: (state: Partial<ExpenseViewState>) => void
}

export const useExpenseViewStore = create<ExpenseViewState>()(
	persist(
		set => ({
			view: ExpenseView.Expenses,
			displayType: ExpensesDisplayTypes.Cards,
			timeFrame: ExpensesTimeFrameTypes.Month,
			update: state => set({ ...state }),
		}),
		{
			name: "expense-view",
			storage: createJSONStorage(() => localStorage),
		}
	)
)
