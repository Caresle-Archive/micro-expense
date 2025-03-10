import {
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
	Textarea,
} from "@heroui/react"
import { useExpenseDetailsStore } from "../../_states/expense-details.state"
import Icons from "../../../../components/shared/icons"
import { useExpenseStore } from "../../_states/expense.state"
import { useExpenseDeleteStore } from "../../_states/expense-delete.state"

const DetailsHeader = () => {
	const { item } = useExpenseDetailsStore(state => state)
	const { update: updateEdit } = useExpenseStore(state => state)
	const { update: updateDelete } = useExpenseDeleteStore(state => state)

	return (
		<ModalHeader>
			<div className="flex items-center justify-between w-full">
				<div className="dark:text-foreground-200">
					Details {item.description}
				</div>
				<div className="flex items-center gap-2 mr-2">
					<Button
						variant="flat"
						size="sm"
						color="secondary"
						onPress={() => updateEdit({ show: true, item, isEdit: true })}
					>
						<Icons.Actions.Edit className="size-4" />
						Edit
					</Button>
					<Button
						variant="flat"
						size="sm"
						color="danger"
						onPress={() => updateDelete({ show: true, item })}
					>
						<Icons.Actions.Delete className="size-4" />
						Delete
					</Button>
				</div>
			</div>
		</ModalHeader>
	)
}

export default function ExpenseDetailsModal() {
	const { show, update, item } = useExpenseDetailsStore(state => state)

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<DetailsHeader />
				<ModalBody>
					<Input
						label="Category"
						value={item.category?.name ?? ""}
						disabled
						onChange={() => {}}
					/>

					<Input
						label="Date"
						value={item.date ?? ""}
						disabled
						onChange={() => {}}
						type="date"
					/>

					<div className="flex items-center gap-2">
						<Input
							label="Amount"
							value={item.amount + ""}
							disabled
							onChange={() => {}}
						/>
						<Input
							className="w-1/3"
							label="Currency"
							value={item.currency ?? ""}
							disabled
							onChange={() => {}}
						/>
					</div>
					{item?.filePath && (
						<div className="w-full h-[50vh] flex items-center justify-center">
							<object
								className="rounded-lg h-full aspect-auto object-contain dark:text-foreground-200"
								data={`http://localhost:8000${item.fileUrl}`}
							>
								IMAGE NOT FOUND
							</object>
						</div>
					)}

					<Textarea
						value={item.notes ?? ""}
						disabled
						onChange={() => {}}
						label="Notes"
					/>
				</ModalBody>
				<ModalFooter></ModalFooter>
			</ModalContent>
		</Modal>
	)
}
