import MainLayout from "../../components/layouts/main-layout"
import ExpenseDeleteModal from "./_components/_modals/expense-delete-modal"
import ExpenseDetailsModal from "./_components/_modals/expense-details-modal"
import ExpenseModal from "./_components/_modals/expense-modal"
import ExpenseViewHandler from "./_components/expense-view-handler"
import ExpensesActions from "./_components/expenses-actions"
import ExpensesProvider from "./_hooks/expenses-provider"

const Header = () => {
	return (
		<div className="bg-white rounded-lg shadow p-2 dark:bg-foreground-50">
			<h1 className="text-lg font-semibold">Expenses</h1>
		</div>
	)
}

export default function ExpensePage() {
	return (
		<MainLayout className="flex flex-col gap-2 overflow-y-auto">
			<ExpensesProvider>
				{/* Modals */}
				<ExpenseModal />
				<ExpenseDetailsModal />
				<ExpenseDeleteModal />
				{/* Content */}
				<Header />
				<div className="bg-white flex-1 rounded-lg shadow p-2 flex flex-col gap-2 overflow-y-auto dark:bg-foreground-50">
					<ExpensesActions />
					<ExpenseViewHandler />
				</div>
			</ExpensesProvider>
		</MainLayout>
	)
}
