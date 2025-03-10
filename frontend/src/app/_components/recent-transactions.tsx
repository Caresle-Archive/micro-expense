import { ExpenseEntity } from "../../entities/expense.entity"
import { useHome } from "../_hooks/useHome"

const ExpenseItem = ({ expense }: { expense: ExpenseEntity }) => {
	// const IconSelected =
	// 	Icons.CategoryIcons[
	// 		expense?.category?.icon as keyof typeof Icons.CategoryIcons
	// 	]
	return (
		<div className="bg-white rounded-lg shadow p-2 dark:bg-foreground-50">
			{/* <IconSelected /> */}
			<div className="flex items-center gap-2 justify-between">
				<div className="font-semibold">{expense.description}</div>
				<div className="flex items-center gap-1">
					<div className="font-semibold">$</div>
					<div>{expense.amount}</div>
				</div>
			</div>
		</div>
	)
}

export default function RecentTransactions() {
	const { homeData } = useHome()

	return (
		<div className="bg-white rounded-lg shadow p-2 flex flex-col gap-2 overflow-y-auto dark:bg-foreground-50">
			<h2 className="font-semibold">Recent Transactions</h2>
			<div className="bg-slate-200 flex-1 rounded-lg p-2 overflow-y-auto flex flex-col gap-2 dark:bg-foreground-100">
				{homeData?.recent_expenses?.map((expense, index) => (
					<ExpenseItem key={index} expense={expense} />
				))}
			</div>
		</div>
	)
}
