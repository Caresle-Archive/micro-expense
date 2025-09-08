import { useHome } from "../_hooks/useHome"

const MonthlyContainer = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className="bg-white rounded-lg p-2 flex-1 flex items-center justify-center font-semibold shadow dark:bg-foreground-50">
			{children}
		</div>
	)
}

export default function MonthlyExpenses() {
	const { homeData } = useHome()

	return (
		<div className="bg-white rounded-lg shadow p-2 flex flex-col gap-2 dark:bg-foreground-50">
			<h2 className="font-semibold">Monthly Expenses</h2>
			<div className="bg-slate-200 flex-1 rounded-lg p-2 dark:bg-foreground-100 flex gap-2">
				<MonthlyContainer>
					Total: $ {homeData?.general_totals?.total ?? 0}
				</MonthlyContainer>
				<MonthlyContainer>
					Total Expenses: {homeData?.general_totals?.total_expenses ?? 0}
				</MonthlyContainer>
			</div>
		</div>
	)
}
