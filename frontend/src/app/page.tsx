import MainLayout from "../components/layouts/main-layout"
import WalletModal from "./_components/_modals/wallet-modal"
import WalletSlider from "./_components/wallet-slider"

const Header = () => {
	return (
		<div className="bg-white rounded-lg shadow p-2">
			<h1 className="text-lg font-semibold">Micro Expenses</h1>
		</div>
	)
}

const MonthlyExpenses = () => {
	return (
		<div className="bg-white rounded-lg shadow p-2">
			<h2>Monthly Expenses</h2>
		</div>
	)
}

const RecentTransactions = () => {
	return (
		<div className="bg-white rounded-lg shadow p-2">
			<h2>Recent Transactions</h2>
		</div>
	)
}

const DangerZone = () => {
	return (
		<div className="bg-white rounded-lg shadow p-2">
			<h2>Danger Zone</h2>
		</div>
	)
}

const CategoriesBreakdown = () => {
	return (
		<div className="bg-white rounded-lg shadow p-2">
			<h2>Categories Breakdown</h2>
		</div>
	)
}

export default function HomePage() {
	return (
		<MainLayout className="flex flex-col gap-2 overflow-y-auto">
			{/* Modals */}
			<WalletModal />
			{/* Content */}
			<Header />
			<WalletSlider />
			<div className="flex-1 grid grid-cols-2 gap-2">
				<MonthlyExpenses />
				<RecentTransactions />
				<DangerZone />
				<CategoriesBreakdown />
			</div>
		</MainLayout>
	)
}
