export interface HomeEntity {
	general_totals: GeneralTotals
	category_breakdown: CategoryBreakdown[]
	recent_expenses: RecentExpense[]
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

export interface RecentExpense {
	description: string
	amount: number
	currency_name: string
	symbol: string
}
