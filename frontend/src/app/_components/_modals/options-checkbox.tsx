import { Switch } from "@heroui/react"
import { useWalletStore } from "../../_state/wallet.state"

export default function OptionsCheckbox() {
	const { item, update } = useWalletStore(state => state)

	return (
		<div className="flex items-center gap-2">
			<Switch
				isSelected={item?.enabled ?? true}
				onValueChange={e => update({ item: { ...item, enabled: e } })}
			>
				Enable
			</Switch>
			<Switch
				isSelected={item?.takeForBalance ?? true}
				onValueChange={e => update({ item: { ...item, takeForBalance: e } })}
			>
				Use for balance
			</Switch>
			<Switch
				isSelected={item?.creditCard ?? false}
				onValueChange={e => update({ item: { ...item, creditCard: e } })}
			>
				Credit Card
			</Switch>
		</div>
	)
}
