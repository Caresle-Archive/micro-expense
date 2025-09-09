import { Button, Input } from "@heroui/react"
import Icons from "../../../components/shared/icons"
import { useExpenseStore } from "../_states/expense.state"
import { ExpenseEntity } from "../../../entities/expense.entity"
import { useEffect, useState } from "react"
import { useExpenses } from "../_hooks/expenses-provider"
import ExpenseTab from "./_topActions/expense-tab"
import TimeFrameActions from "./_topActions/time-frame-actions"
import ExpensesDisplayType from "./_topActions/expenses-display-type"
import { ExpenseView, useExpenseViewStore } from "../_states/expense-view.state"
import { useWalletStore } from "../../_state/wallet.state"
import { WalletEntity } from "../../../entities/wallet.entity"
import { useReportStore } from "../_states/report.state"
import { ReportEntity } from "../../../entities/report.entity"

const FilterActions = () => {
	const { update } = useExpenseStore.getState()
	const { update: updateWallet } = useWalletStore.getState()
	const { update: updateReport } = useReportStore.getState()
	const { view } = useExpenseViewStore(state => state)

	const onAdd = () => {
		if (view === ExpenseView.Expenses) {
			update({
				show: true,
				isEdit: false,
				item: {} as ExpenseEntity,
				errors: {},
			})
		}

		if (view === ExpenseView.Wallets) {
			updateWallet({ show: true, isEdit: false, item: {} as WalletEntity })
		}

		if (view === ExpenseView.Reports) {
			updateReport({ show: true, isEdit: false, item: {} as ReportEntity })
		}
	}

	return (
		<div className="flex items-center gap-2 w-full">
			<Button
				color="primary"
				startContent={<Icons.Actions.Add className="size-4" />}
				onPress={onAdd}
			>
				Add
			</Button>
			<ExpenseTab />
			<ExpensesDisplayType />
			<TimeFrameActions />
		</div>
	)
}

const SearchActions = () => {
	const { setExpenses, originalExpenses } = useExpenses()
	const [search, setSearch] = useState("")

	useEffect(() => {
		if (originalExpenses?.length === 0) return
		setExpenses(
			originalExpenses.filter(expense =>
				expense.description?.toLowerCase().includes(search.toLowerCase())
			)
		)
	}, [search, originalExpenses, setExpenses])

	return (
		<div className="w-full md:w-1/3">
			<Input
				disabled={originalExpenses?.length === 0}
				value={search}
				onChange={e => setSearch(e.target.value)}
				startContent={<Icons.Actions.Search className="size-4" />}
				placeholder="Search"
			/>
		</div>
	)
}

export default function ExpensesActions() {
	return (
		<div className="flex justify-between items-center">
			<FilterActions />
			<SearchActions />
		</div>
	)
}
