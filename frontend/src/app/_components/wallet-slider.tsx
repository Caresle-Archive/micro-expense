import { Button, Tooltip } from "@heroui/react"
import Icons from "../../components/shared/icons"

const Wallet = () => {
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
					<Button color="primary" isIconOnly variant="flat" size="sm">
						<Icons.Misc.Settings className="size-5" />
					</Button>
				</Tooltip>
			</div>
			<h1>Wallet 1</h1>
			<div>
				<p>Balance: 1000 USD</p>
			</div>
		</div>
	)
}

export default function WalletSlider() {
	return (
		<section className="bg-white rounded-lg shadow p-2">
			<div className="w-full flex justify-between items-center p-1">
				<strong>My Wallets</strong>
				<Button
					startContent={<Icons.Actions.Add />}
					color="primary"
					variant="solid"
				>
					Add Wallet
				</Button>
			</div>
			<div className="bg-slate-200 rounded-lg p-2 shadow-inner grid grid-cols-3 gap-2">
				<Wallet />
				<Wallet />
				<Wallet />
			</div>
		</section>
	)
}
