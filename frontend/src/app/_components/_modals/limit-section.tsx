import { Autocomplete, AutocompleteItem, Input } from "@heroui/react"
import { Key, useState } from "react"
import { CURRENCIES } from "../../../constants/currencies"
import { useWalletStore } from "../../_state/wallet.state"

export default function LimitSection() {
	const [combobox, setCombobox] = useState<Key | null>(null)
	const { item, update, errors } = useWalletStore(state => state)
	const isInvalid = Object.keys(errors).length > 0

	return (
		<div className="flex items-center gap-2">
			<Input
				isInvalid={isInvalid && !!errors.limitPerMonth?.length}
				errorMessage={errors.limitPerMonth?.[0]}
				label="Limit per month"
				type="number"
				min={0}
				value={item?.limitPerMonth?.toString() ?? "0"}
				onChange={e =>
					update({ item: { ...item, limitPerMonth: +e.target.value } })
				}
			/>
			<Autocomplete
				isInvalid={isInvalid && !!errors.currencyId?.length}
				errorMessage={errors.currencyId?.[0]}
				placeholder="Currency"
				label={"Select a Currency"}
				className="w-full"
				items={CURRENCIES}
				itemID="id"
				selectedKey={combobox?.toString() ?? item?.currencyId?.toString() ?? ""}
				onSelectionChange={e => {
					setCombobox(e ?? null)
					update({ item: { ...item, currencyId: e as number } })
				}}
			>
				{currency => (
					<AutocompleteItem key={currency?.id}>
						{currency?.symbol}
					</AutocompleteItem>
				)}
			</Autocomplete>
		</div>
	)
}
