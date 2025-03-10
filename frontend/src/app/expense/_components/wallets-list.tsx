import { useQuery } from "@tanstack/react-query"
import ContainerExpensesView from "../../../components/shared/container-expenses-view"
import { WalletEntity } from "../../../entities/wallet.entity"
import { QueryKeys } from "../../../constants/queryKeys"
import WalletService from "../../../services/wallet.service"
import { ExpenseView, useExpenseViewStore } from "../_states/expense-view.state"
import { useMemo } from "react"
import Wallet from "../../../components/shared/wallet/wallet"
import WalletPreferencesModal from "../../_components/_modals/wallet-preferences-modal"
import WalletModal from "../../_components/_modals/wallet-modal"

export default function WalletsList() {
	const { view } = useExpenseViewStore(state => state)

	const QWallets = useQuery<WalletEntity[]>({
		enabled: view === ExpenseView.Wallets,
		queryKey: [QueryKeys.WALLETS],
		queryFn: WalletService.getWallets,
	})

	const wallets = useMemo(() => QWallets?.data ?? [], [QWallets])

	return (
		<ContainerExpensesView>
			<WalletModal />
			<WalletPreferencesModal />
			<div className="grid grid-cols-4 gap-2">
				{wallets?.map(wallet => (
					<Wallet key={wallet.id} wallet={wallet} />
				))}
			</div>
		</ContainerExpensesView>
	)
}
