import Icons from "../../components/shared/icons"
import { ExpenseEntity } from "../../entities/expense.entity"
import { useHome } from "../_hooks/useHome"

const ExpenseItem = ({ expense }: { expense: ExpenseEntity }) => {
	return (
		<div className="bg-white rounded-lg shadow p-2 dark:bg-foreground-50">
			<div className="flex items-center gap-2 justify-between">
				<div className="font-semibold">{expense.description}</div>
				<div className="flex items-center gap-1">
					<div className="font-semibold">$</div>
					<div>{expense.amount}</div>
					<div>{expense.currency}</div>
				</div>
			</div>
		</div>
	)
}

export default function RecentTransactions() {
	const { homeData } = useHome()
	const isEmpty =
		!homeData?.recent_expenses || homeData.recent_expenses.length === 0

	return (
		<div className="bg-white rounded-lg shadow p-2 flex flex-col gap-2 overflow-y-auto dark:bg-foreground-50">
			<h2 className="font-semibold">Recent Transactions</h2>
			<div className="bg-slate-200 flex-1 rounded-lg p-2 overflow-y-auto flex flex-col gap-2 dark:bg-foreground-100">
				{isEmpty && (
					<div className="flex-1 flex flex-col gap-2 items-center justify-center text-slate-500">
						<Icons.Misc.NoData className="size-12" />
						No recent transactions available.
					</div>
				)}
				{!isEmpty &&
					homeData?.recent_expenses?.map((expense, index) => (
						<ExpenseItem key={index} expense={expense} />
					))}
			</div>
		</div>
	)
}
