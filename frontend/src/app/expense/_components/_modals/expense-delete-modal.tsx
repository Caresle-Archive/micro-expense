import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useExpenseDeleteStore } from "../../_states/expense-delete.state"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import ExpenseService from "../../../../services/expenses.service"
import { ExpenseEntity } from "../../../../entities/expense.entity"
import { QueryKeys } from "../../../../constants/queryKeys"

export default function ExpenseDeleteModal() {
	const { show, update, item } = useExpenseDeleteStore(state => state)
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: ExpenseService.deleteExpense,
		onSuccess: () => {
			update({ show: false, item: {} as ExpenseEntity })
			queryClient.invalidateQueries({
				queryKey: [QueryKeys.EXPENSES],
			})
		},
	})

	const onSubmit = () => {
		mut.mutate(item.id)
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="dark:text-foreground-500">Expense Delete</ModalHeader>
				<ModalBody className="dark:text-foreground-500">Delete Expense</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						Cancel
					</Button>
					<Button
						variant="solid"
						color="danger"
						onPress={onSubmit}
						disabled={mut.isPending}
					>
						Confirm
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
