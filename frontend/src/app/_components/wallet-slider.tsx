import { Button } from "@heroui/react"
import Icons from "../../components/shared/icons"
import { useQuery } from "@tanstack/react-query"
import { QueryKeys } from "../../constants/queryKeys"
import WalletService from "../../services/wallet.service"
import { useMemo } from "react"
import { WalletEntity } from "../../entities/wallet.entity"
import { useWalletStore } from "../_state/wallet.state"
import Wallet from "../../components/shared/wallet/wallet"

export default function WalletSlider() {
	const QWallet = useQuery<WalletEntity[]>({
		queryKey: [QueryKeys.WALLETS],
		queryFn: () => WalletService.getWallets(),
	})

	const wallets = useMemo(() => {
		const allWallets = QWallet?.data ?? []
		return allWallets.slice(0, 3)
	}, [QWallet?.data])
	const { update } = useWalletStore(state => state)

	return (
		<section className="bg-white rounded-lg shadow p-2 dark:bg-foreground-50">
			<div className="w-full flex justify-between items-center p-1">
				<strong>My Wallets</strong>
				<Button
					onPress={() =>
						update({ show: true, isEdit: false, item: {} as WalletEntity })
					}
					startContent={<Icons.Actions.Add />}
					color="primary"
					variant="solid"
				>
					Add Wallet
				</Button>
			</div>
			<div className="bg-slate-200 rounded-lg p-2 shadow-inner grid md:grid-cols-3 gap-2 dark:bg-foreground-100 overflow-y-auto">
				{wallets?.length === 0 && <div className="col-span-3">No Wallets</div>}
				{wallets?.length > 0 &&
					wallets.map(wallet => <Wallet key={wallet.id} wallet={wallet} />)}
			</div>
		</section>
	)
}
