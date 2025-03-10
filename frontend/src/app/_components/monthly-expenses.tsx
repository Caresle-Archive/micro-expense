import { useHome } from "../_hooks/useHome"

export default function MonthlyExpenses() {
	const { homeData } = useHome()

	return (
		<div className="bg-white rounded-lg shadow p-2 flex flex-col gap-2 dark:bg-foreground-50">
			<h2 className="font-semibold">Monthly Expenses</h2>
			<div className="bg-slate-200 flex-1 rounded-lg p-2 dark:bg-foreground-100">
				<div>Total: {homeData?.general_totals?.total}</div>
				<div>TotalExpenses: {homeData?.general_totals?.total_expenses}</div>
			</div>
		</div>
	)
}
