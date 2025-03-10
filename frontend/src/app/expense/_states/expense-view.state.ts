import { create } from "zustand"

export enum ExpenseView {
	Expenses = "expenses",
	Reports = "reports",
	Wallets = "wallets",
}

export enum ExpensesDisplayTypes {
	Cards = "cards",
	Table = "table",
}

export interface ExpenseViewState {
	view: ExpenseView
	displayType: ExpensesDisplayTypes
	update: (state: Partial<ExpenseViewState>) => void
}

export const useExpenseViewStore = create<ExpenseViewState>(set => ({
	view: ExpenseView.Expenses,
	displayType: ExpensesDisplayTypes.Cards,
	update: state => set({ ...state }),
}))
