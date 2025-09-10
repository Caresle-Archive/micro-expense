import { useQuery } from "@tanstack/react-query"
import MainLayout from "../components/layouts/main-layout"
import WalletModal from "./_components/_modals/wallet-modal"
import WalletSlider from "./_components/wallet-slider"
import { QueryKeys } from "../constants/queryKeys"
import HomeService from "../services/home.service"
import { HomeEntity } from "../entities/home.entity"
import { useMemo } from "react"
import { HomeProvider } from "./_hooks/useHome"
import MonthlyExpenses from "./_components/monthly-expenses"
import CategoriesBreakdown from "./_components/categories-breakdown"
import RecentTransactions from "./_components/recent-transactions"
import BudgetAlerts from "./_components/budget-alerts"
import WalletDeleteModal from "./_components/_modals/wallet-delete-modal"
import BudgetAlertDeleteModal from "./_components/_modals/budget-alert-delete-modal"
import BudgetAlertModal from "./_components/_modals/budget-alert-modal"

export default function HomePage() {
	const QHome = useQuery<HomeEntity>({
		queryKey: [QueryKeys.HOME],
		queryFn: HomeService.getHome,
	})

	const data = useMemo(() => QHome?.data ?? ({} as HomeEntity), [QHome])

	return (
		<HomeProvider homeData={data}>
			<MainLayout className="flex flex-col gap-2 overflow-y-auto">
				{/* Modals */}
				<WalletModal />
				<WalletDeleteModal />
				<BudgetAlertModal />
				<BudgetAlertDeleteModal />

				{/* Content */}
				<WalletSlider />
				<div className="flex-1 hidden md:grid lg:grid-cols-2 lg:grid-rows-2 gap-2 overflow-y-auto">
					<MonthlyExpenses />
					<RecentTransactions />
					<BudgetAlerts />
					<CategoriesBreakdown />
				</div>
			</MainLayout>
		</HomeProvider>
	)
}
