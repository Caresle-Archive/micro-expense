import { Button, Chip, Tooltip } from "@heroui/react"
import { WalletEntity } from "../../../entities/wallet.entity"
import Icons from "../icons"
import { useWalletStore } from "../../../app/_state/wallet.state"
import { CURRENCIES } from "../../../constants/currencies"
import { useWalletDeleteStore } from "../../../app/_state/wallet-delete.state"

export default function Wallet({ wallet }: { wallet: WalletEntity }) {
	const { update } = useWalletStore.getState()
	const { update: updateDelete } = useWalletDeleteStore.getState()
	const currency = CURRENCIES.find(c => c.id === wallet.currencyId)

	const onEditWallet = () => {
		update({ item: wallet, show: true, isEdit: true })
	}

	const onDeleteWallet = () => {
		updateDelete({ item: wallet, show: true })
	}

	return (
		<div className="bg-white rounded-lg p-2 h-[15vh] flex flex-col gap-2 transition-all duration-300 ring-0 hover:ring-2 dark:bg-foreground-50">
			<div className="flex items-center justify-between w-full">
				<div className="flex items-center gap-2">
					<Icons.Misc.Wallet className="size-6" />
					{wallet.creditCard && (
						<Chip color="secondary" variant="flat">
							Credit
						</Chip>
					)}
					<Chip color="primary" variant="flat">
						{currency?.symbol}
					</Chip>
					<Chip color={wallet.enabled ? "success" : "danger"} variant="flat">
						{wallet.enabled ? "Enabled" : "Disabled"}
					</Chip>
				</div>
				<div className="flex items-center gap-2">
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
							onPress={onEditWallet}
						>
							<Icons.Misc.Settings className="size-5" />
						</Button>
					</Tooltip>
					<Tooltip
						content="Delete Wallet"
						delay={100}
						placement="bottom"
						color="danger"
					>
						<Button
							color="danger"
							isIconOnly
							variant="flat"
							size="sm"
							onPress={onDeleteWallet}
						>
							<Icons.Actions.Delete className="size-5" />
						</Button>
					</Tooltip>
				</div>
			</div>
			<h1 className="font-semibold">{wallet.name}</h1>
			<div>
				{wallet.creditLimit > 0 && <p>Limit: {wallet.creditLimit}</p>}
				{!wallet.takeForBalance && (
					<Chip variant="flat" color="warning">
						No Used for balance
					</Chip>
				)}
			</div>
		</div>
	)
}
