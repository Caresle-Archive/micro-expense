import { ExpenseView, useExpenseViewStore } from "../_states/expense-view.state"
import ExpensesList from "./expenses-list"
import ReportTable from "./report-table"
import WalletsList from "./wallets-list"

export default function ExpenseViewHandler() {
	const { view } = useExpenseViewStore(state => state)

	if (view === ExpenseView.Expenses) return <ExpensesList />
	if (view === ExpenseView.Reports) return <ReportTable />
	if (view === ExpenseView.Wallets) return <WalletsList />

	return <>Default</>
}
