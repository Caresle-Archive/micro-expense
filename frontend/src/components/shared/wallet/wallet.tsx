import { Button, Tooltip } from "@heroui/react"
import { useWalletPreferencesStore } from "../../../app/_state/wallet-preferences.state"
import { WalletEntity } from "../../../entities/wallet.entity"
import Icons from "../icons"

export default function Wallet({ wallet }: { wallet: WalletEntity }) {
	const { update } = useWalletPreferencesStore(state => state)
	return (
		<div
			className="bg-white rounded-lg p-2 h-[15vh] flex flex-col gap-2 transition-all duration-300 ring-0 hover:ring-2
			dark:bg-foreground-50
		"
		>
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
