import ExpenseItem from "./expense-item"
import Icons from "../../../components/shared/icons"
import { useExpenses } from "../_hooks/expenses-provider"
import ContainerExpensesView from "../../../components/shared/container-expenses-view"
import {
	ExpensesDisplayTypes,
	useExpenseViewStore,
} from "../_states/expense-view.state"
import ExpenseTable from "./_expenses_views/expense-table"

export default function ExpensesList() {
	const { filteredExpenses } = useExpenses()
	const { displayType } = useExpenseViewStore(state => state)

	const ExpenseGrid = () => {
		return (
			<div className="gap-2 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 overflow-y-auto p-1">
				{filteredExpenses.map((expense, i) => (
					<ExpenseItem key={i} expense={expense} />
				))}
			</div>
		)
	}

	return (
		<ContainerExpensesView>
			{filteredExpenses?.length <= 0 && (
				<div className="h-full flex items-center justify-center flex-col gap-2 text-slate-500 animate-pulse transition-all">
					<Icons.Misc.NoData className="size-20" />
					No expenses found
				</div>
			)}
			{filteredExpenses?.length > 0 &&
				displayType === ExpensesDisplayTypes.Cards && <ExpenseGrid />}
			{filteredExpenses?.length > 0 &&
				displayType === ExpensesDisplayTypes.Table && <ExpenseTable />}
		</ContainerExpensesView>
	)
}
