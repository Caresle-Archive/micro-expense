import { Autocomplete, AutocompleteItem, Input } from "@heroui/react"
import { useExpenseStore } from "../_states/expense.state"
import { CURRENCIES } from "../../../constants/currencies"
import { Key, useEffect, useState } from "react"

export default function AmountInput() {
	const [combobox, setCombobox] = useState<Key | null>(null)
	const { update, item, isEdit, show, errors } = useExpenseStore(state => state)
	const isInvalid = Object.keys(errors).length > 0

	useEffect(() => {
		if (show && isEdit) {
			const currency = CURRENCIES.find(c => c.id === +item?.currency)
			setCombobox(currency?.id ?? null)
		}
	}, [item?.currency, show, isEdit])

	return (
		<div className="flex flex-col md:flex-row md:items-start gap-2">
			<Input
				isInvalid={isInvalid && !!errors?.amount?.length}
				errorMessage={errors?.amount?.[0]}
				label="Amount"
				type="number"
				step={0.01}
				className="md:w-3/4 w-full"
				value={item?.amount?.toString() ?? "0"}
				onChange={e => update({ item: { ...item, amount: +e.target.value } })}
			/>
			<Autocomplete
				isInvalid={isInvalid && !!errors?.currency?.length}
				errorMessage={errors?.currency?.[0]}
				label={"Select a Currency"}
				className="md:w-1/4 w-full"
				items={CURRENCIES}
				itemID="id"
				selectedKey={combobox?.toString() ?? null}
				onSelectionChange={e => {
					setCombobox(e ?? null)
					update({ item: { ...item, currency: e as string } })
				}}
			>
				{currency => (
					<AutocompleteItem key={currency?.id} textValue={currency.symbol}>
						{currency?.symbol}
					</AutocompleteItem>
				)}
			</Autocomplete>
		</div>
	)
}
