import { Autocomplete, AutocompleteItem, Input } from "@heroui/react"
import { useExpenseStore } from "../_states/expense.state"
import { CURRENCIES } from "../../../constants/currencies"
import { Key, useEffect, useState } from "react"

export default function AmountInput() {
	const [combobox, setCombobox] = useState<Key | null>(null)
	const { update, item, isEdit, show } = useExpenseStore(state => state)

	useEffect(() => {
		if (show && isEdit) {
			const currency = CURRENCIES.find(c => c.id === item?.currency)
			setCombobox(currency?.id ?? null)
		}
	}, [item?.currency, show, isEdit])

	return (
		<div className="flex items-center gap-2">
			<Input
				label="Amount"
				type="number"
				step={0.01}
				className="w-3/4"
				value={item?.amount?.toString() ?? "0"}
				onChange={e => update({ item: { ...item, amount: +e.target.value } })}
			/>
			<Autocomplete
				label={"Select a Currency"}
				className="w-1/4"
				items={CURRENCIES}
				itemID="id"
				selectedKey={combobox?.toString()}
				onSelectionChange={key => setCombobox(key)}
			>
				{currency => (
					<AutocompleteItem
						key={currency?.id}
						onPress={() => update({ item: { ...item, currency: currency.id } })}
					>
						{currency?.id}
					</AutocompleteItem>
				)}
			</Autocomplete>
		</div>
	)
}
