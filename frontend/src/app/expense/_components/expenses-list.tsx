import { ExpenseEntity } from "../../../entities/expense.entity"
import { useQuery } from "@tanstack/react-query"
import { QueryKeys } from "../../../constants/queryKeys"
import ExpenseService from "../../../services/expenses.service"
import { useMemo } from "react"
import ExpenseItem from "./expense-item"

export default function ExpensesList() {
	const QExpenses = useQuery<ExpenseEntity[]>({
		queryKey: [QueryKeys.EXPENSES],
		queryFn: ExpenseService.getExpenses,
	})

	const expenses = useMemo(() => QExpenses?.data ?? [], [QExpenses])

	return (
		<div className="flex-1 flex flex-col gap-2 overflow-y-auto">
			<div>Expenses list</div>
			<div className="bg-slate-200 rounded-lg p-2 flex-1 overflow-y-auto">
				<div className="gap-2 grid grid-cols-4 overflow-y-auto p-1">
					{expenses.map((expense, i) => (
						<ExpenseItem key={i} expense={expense} />
					))}
				</div>
			</div>
		</div>
	)
}
