import { Input, Textarea } from "@heroui/react"
import CategorySelect from "../category-select"
import AmountInput from "../amount-input"
import FileDropzone from "../file-dropzone"
import { useExpenseStore } from "../../_states/expense.state"
import WalletSelector from "../wallet-selector"
import moment from "moment"

export default function ExpenseForm() {
	const { update, item, optionsModalShow, errors } = useExpenseStore(
		state => state
	)
	const isInvalid = Object.keys(errors).length > 0

	return (
		<div className="flex flex-col gap-2 flex-1 overflow-y-auto p-1">
			<Input
				isInvalid={isInvalid && !!errors?.description?.length}
				errorMessage={errors?.description?.[0]}
				label="Description"
				value={item?.description ?? ""}
				onChange={e =>
					update({ item: { ...item, description: e.target.value } })
				}
			/>
			{/* <SpecialCategoriesSelector /> */}
			{!optionsModalShow?.show && <CategorySelect />}
			<Input
				isInvalid={isInvalid && !!errors?.date?.length}
				errorMessage={errors?.date?.[0]}
				label="Date"
				type="date"
				value={
					item?.date ? moment.utc(item?.date).format("YYYY-MM-DD") ?? "" : ""
				}
				onChange={e =>
					update({ item: { ...item, date: new Date(e.target.value) } })
				}
			/>
			<AmountInput />
			<WalletSelector />
			<FileDropzone />
			<Textarea
				isInvalid={isInvalid && !!errors?.notes?.length}
				errorMessage={errors?.notes?.[0]}
				label="Notes"
				value={item?.notes ?? ""}
				onChange={e => update({ item: { ...item, notes: e.target.value } })}
			/>
		</div>
	)
}
