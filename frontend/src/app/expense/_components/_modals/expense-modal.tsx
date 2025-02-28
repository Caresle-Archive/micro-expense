import {
	Autocomplete,
	AutocompleteItem,
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
	Textarea,
} from "@heroui/react"
import { useExpenseStore } from "../../_states/expense.state"
import Icons from "../../../../components/shared/icons"

const Form = () => {
	return (
		<div className="flex flex-col gap-2 flex-1">
			<Input label="Description" />
			<Autocomplete label={"Select a Category"}>
				{["Food", "Transportation", "Others"].map(category => (
					<AutocompleteItem
						key={category}
						startContent={<Icons.Actions.Add className="size-4" />}
					>
						{category}
					</AutocompleteItem>
				))}
			</Autocomplete>
			<Input label="Date" type="date" />
			<div className="flex items-center gap-2">
				<Input label="Amount" type="number" step={0.01} className="w-3/4" />
				<Autocomplete label={"Select a Currency"} className="w-1/4">
					{["USD", "MXN"].map(currency => (
						<AutocompleteItem key={currency}>{currency}</AutocompleteItem>
					))}
				</Autocomplete>
			</div>
			<div
				className="flex-1 bg-gray-100 rounded-lg border-2 border-slate-300 border-dashed text-slate-500 flex flex-col justify-center
                items-center select-none
            "
			>
				<Icons.Misc.FileDownload className="size-12" />
				Drag and drop a file here
			</div>
			<Textarea label="Notes" />
		</div>
	)
}

export default function ExpenseModal() {
	const { show, update, isEdit } = useExpenseStore(state => state)

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			className="max-w-[700px] min-h-[70vh]"
		>
			<ModalContent>
				<ModalHeader>{isEdit ? "Update Expense" : "Add Expense"}</ModalHeader>
				<ModalBody className="flex-1 flex flex-col">
					<Form />
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						Cancel
					</Button>
					<Button variant="solid" color="primary">
						Confirm
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
