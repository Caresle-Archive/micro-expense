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
import { useMutation, useQueryClient } from "@tanstack/react-query"
import CategoryService from "../../../../services/category.service"
import { CategoryEntity } from "../../../../entities/category.entity"
import { QueryKeys } from "../../../../constants/queryKeys"

export default function CategoryModal() {
	const { show, update, item, isEdit } = useCateogryStore(state => state)
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (body: CategoryEntity) => {
			if (isEdit) return CategoryService.updateCategory(body)
			return CategoryService.createCategory(body)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [QueryKeys.CATEGORIES],
			})
			update({ show: false, item: {} as CategoryEntity })
		},
	})

	const onSubmit = () => {
		item.icon = "Food"
		item.color = "#FF0000"
		if (!isEdit) item.id = 0

		mut.mutate(item)
	}
	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader>Category</ModalHeader>
				<ModalBody>
					<Input
						placeholder="Name"
						label="Name"
						value={item?.name}
						onChange={e => update({ item: { ...item, name: e.target.value } })}
					/>
					<Textarea
						placeholder="Description"
						label="Description"
						value={item?.description}
						onChange={e =>
							update({ item: { ...item, description: e.target.value } })
						}
					/>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						Cancel
					</Button>
					<Button
						variant="solid"
						color="primary"
						disabled={mut.isPending}
						onPress={onSubmit}
					>
						Confirm
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
