import {
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useExpenseDetailsStore } from "../../_states/expense-details.state"

export default function ExpenseDetailsModal() {
	const { show, update } = useExpenseDetailsStore(state => state)

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader>Expense Details</ModalHeader>
				<ModalBody>Details</ModalBody>
				<ModalFooter>
					{/* <Button variant="ghost" onPress={() => update({ show: false })}>
						Cancel
					</Button>
					<Button variant="solid" color="primary">
						Confirm
					</Button> */}
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
