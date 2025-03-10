import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useCateogryDeleteStore } from "../../_states/category-delete.state"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import CategoryService from "../../../../services/category.service"
import { CategoryEntity } from "../../../../entities/category.entity"
import { QueryKeys } from "../../../../constants/queryKeys"

export default function CategoryDeleteModal() {
	const { show, update, item } = useCateogryDeleteStore(state => state)
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: () => CategoryService.deleteCategory(item.id),
		onSuccess: () => {
			update({ show: false, item: {} as CategoryEntity })
			queryClient.invalidateQueries({
				queryKey: [QueryKeys.CATEGORIES],
			})
		},
	})

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="dark:text-foreground-500">
					Category Delete
				</ModalHeader>
				<ModalBody className="dark:text-foreground-500">
					Delete category
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						Cancel
					</Button>
					<Button
						variant="solid"
						color="danger"
						onPress={() => mut.mutate()}
						disabled={mut.isPending}
					>
						Confirm
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
