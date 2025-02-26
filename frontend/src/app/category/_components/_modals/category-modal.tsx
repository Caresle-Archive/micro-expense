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
import { useCateogryStore } from "../../_states/category.state"

export default function CategoryModal() {
	const { show, update } = useCateogryStore(state => state)
	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader>Category</ModalHeader>
				<ModalBody>
					<Input placeholder="Name" label="Name" />
					<Textarea placeholder="Description" label="Description" />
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
