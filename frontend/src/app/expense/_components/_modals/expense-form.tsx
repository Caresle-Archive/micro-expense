import { Input, Textarea } from "@heroui/react"
import CategorySelect from "../category-select"
import AmountInput from "../amount-input"
import FileDropzone from "../file-dropzone"
import { useExpenseStore } from "../../_states/expense.state"
import SpecialCategoriesSelector from "../special-categories-selector"
import WalletSelector from "../wallet-selector"

export default function ExpenseForm() {
	const { update, item, optionsModalShow } = useExpenseStore(state => state)

	return (
		<div className="flex flex-col gap-2 flex-1 overflow-y-auto">
			<Input
				label="Description"
				value={item?.description ?? ""}
				onChange={e =>
					update({ item: { ...item, description: e.target.value } })
				}
			/>
			<SpecialCategoriesSelector />
			{!optionsModalShow?.show && <CategorySelect />}
			<Input
				label="Date"
				type="date"
				value={item?.date ?? ""}
				onChange={e => update({ item: { ...item, date: e.target.value } })}
			/>
			<AmountInput />
			<WalletSelector />
			<FileDropzone />
			<Textarea
				label="Notes"
				value={item?.notes ?? ""}
				onChange={e => update({ item: { ...item, notes: e.target.value } })}
			/>
		</div>
	)
}
