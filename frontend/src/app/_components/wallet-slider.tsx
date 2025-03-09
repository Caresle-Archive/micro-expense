import { Button, Tooltip } from "@heroui/react"
import Icons from "../../components/shared/icons"
import { useQuery } from "@tanstack/react-query"
import { QueryKeys } from "../../constants/queryKeys"
import WalletService from "../../services/wallet.service"
import { useMemo } from "react"
import { WalletEntity } from "../../entities/wallet.entity"
import { useWalletStore } from "../_state/wallet.state"
import { useWalletPreferencesStore } from "../_state/wallet-preferences.state"

const Wallet = ({ wallet }: { wallet: WalletEntity }) => {
	const { update } = useWalletPreferencesStore(state => state)
	return (
		<div className="bg-white rounded-lg p-2 h-[15vh] flex flex-col gap-2 transition-all duration-300 ring-0 hover:ring-2">
			<div className="flex items-center justify-between w-full">
				<Icons.Misc.Wallet className="size-6" />
				<Tooltip
					content="Preferences"
					delay={100}
					placement="bottom"
					color="primary"
				>
					<Button
						color="primary"
						isIconOnly
						variant="flat"
						size="sm"
						onPress={() => update({ item: wallet, show: true })}
					>
						<Icons.Misc.Settings className="size-5" />
					</Button>
				</Tooltip>
			</div>
			<h1>{wallet.name}</h1>
			<div>
				<p>Balance: 1000 USD</p>
			</div>
		</div>
	)
}

export default function WalletSlider() {
	const QWallet = useQuery<WalletEntity[]>({
		queryKey: [QueryKeys.WALLETS],
		queryFn: () => WalletService.getWallets(),
	})

	const wallets = useMemo(() => QWallet?.data ?? [], [QWallet?.data])
	const { update } = useWalletStore(state => state)
	return (
		<section className="bg-white rounded-lg shadow p-2">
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
			<div className="bg-slate-200 rounded-lg p-2 shadow-inner grid grid-cols-3 gap-2">
				{wallets?.length === 0 && <div className="col-span-3">No Wallets</div>}
				{wallets?.length > 0 &&
					wallets.map(wallet => <Wallet key={wallet.id} wallet={wallet} />)}
			</div>
		</section>
	)
}
