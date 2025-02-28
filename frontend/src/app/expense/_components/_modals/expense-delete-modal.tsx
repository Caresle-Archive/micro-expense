import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useExpenseDeleteStore } from "../../_states/expense-delete.state"

export default function ExpenseDeleteModal() {
	const { show, update } = useExpenseDeleteStore(state => state)
	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader>Expense Delete</ModalHeader>
				<ModalBody>Delete Expense</ModalBody>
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
