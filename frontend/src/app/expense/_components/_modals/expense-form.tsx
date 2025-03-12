import { Checkbox, Input, Textarea } from "@heroui/react"
import { SPECIAL_CATEGORIES_LIST } from "../../../../constants/special_categories"
import CategorySelect from "../category-select"
import AmountInput from "../amount-input"
import FileDropzone from "../file-dropzone"
import { useExpenseStore } from "../../_states/expense.state"

export default function ExpenseForm() {
	const { update, item, showShoppingList } = useExpenseStore(state => state)
	return (
		<div className="flex flex-col gap-2 flex-1">
			<Input
				label="Description"
				value={item?.description ?? ""}
				onChange={e =>
					update({ item: { ...item, description: e.target.value } })
				}
			/>
			<div className="flex items-center gap-2">
				{SPECIAL_CATEGORIES_LIST.map(category => (
					<Checkbox
						key={category.id}
						value={category.id + ""}
						onChange={() => update({ showShoppingList: !showShoppingList })}
					>
						{category.name}
					</Checkbox>
				))}
			</div>
			{!showShoppingList && <CategorySelect />}
			<Input
				label="Date"
				type="date"
				value={item?.date ?? ""}
				onChange={e => update({ item: { ...item, date: e.target.value } })}
			/>
			<AmountInput />
			<FileDropzone />
			<Textarea
				label="Notes"
				value={item?.notes ?? ""}
				onChange={e => update({ item: { ...item, notes: e.target.value } })}
			/>
		</div>
	)
}
