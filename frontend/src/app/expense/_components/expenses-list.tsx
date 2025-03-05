import { ExpenseEntity } from "../../../entities/expense.entity"
import { useQuery } from "@tanstack/react-query"
import { QueryKeys } from "../../../constants/queryKeys"
import ExpenseService from "../../../services/expenses.service"
import { useMemo } from "react"
import ExpenseItem from "./expense-item"
import Icons from "../../../components/shared/icons"

export default function ExpensesList() {
	const QExpenses = useQuery<ExpenseEntity[]>({
		queryKey: [QueryKeys.EXPENSES],
		queryFn: ExpenseService.getExpenses,
	})

	const expenses = useMemo(() => QExpenses?.data ?? [], [QExpenses])

	const ExpenseGrid = () => {
		return (
			<div className="gap-2 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 overflow-y-auto p-1">
				{expenses.map((expense, i) => (
					<ExpenseItem key={i} expense={expense} />
				))}
			</div>
		)
	}

	return (
		<div className="flex-1 flex flex-col gap-2 overflow-y-auto">
			<div>Expenses list</div>
			<div className="bg-slate-200 rounded-lg p-2 flex-1 overflow-y-auto">
				{expenses?.length <= 0 && (
					<div className="h-full flex items-center justify-center flex-col gap-2 text-slate-500 animate-pulse transition-all">
						<Icons.Misc.NoData className="size-20" />
						No expenses found
					</div>
				)}
				{expenses?.length > 0 && <ExpenseGrid />}
			</div>
		</div>
	)
}
