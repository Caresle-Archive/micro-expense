import { ExpenseEntity } from "./expense.entity"

export interface HomeEntity {
	general_totals: GeneralTotals
	category_breakdown: CategoryBreakdown[]
	recent_expenses: ExpenseEntity[]
}

export interface GeneralTotals {
	total_expenses: number
	total: number
}

export interface CategoryBreakdown {
	id: number
	name: string
	total: number
}
