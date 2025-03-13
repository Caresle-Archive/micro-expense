import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useExpenseStore } from "../../_states/expense.state"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { QueryKeys } from "../../../../constants/queryKeys"
import ExpenseService from "../../../../services/expenses.service"
import { ExpenseEntity } from "../../../../entities/expense.entity"
import { twMerge } from "tailwind-merge"
import ExpenseForm from "./expense-form"
import ShoppingListForm from "../shopping-list-form"

export default function ExpenseModal() {
	const { show, update, isEdit, item, optionsModalShow } = useExpenseStore(
		state => state
	)
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (data: ExpenseEntity) => {
			if (isEdit) {
				return ExpenseService.updateExpense(data)
			}

			return ExpenseService.createExpense(data)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [QueryKeys.EXPENSES],
			})
			update({ isEdit: false, item: {} as ExpenseEntity, show: false })
		},
	})

	const onSubmit = () => {
		if (!isEdit) {
			item.id = 0
		}

		mut.mutate(item)
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			className={twMerge(
				"max-w-[700px] min-h-[70vh] transition-all",
				optionsModalShow.show && "max-w-[1200px]"
			)}
		>
			<ModalContent>
				<ModalHeader className="dark:text-foreground-500">
					{isEdit ? "Update Expense" : "Add Expense"}
				</ModalHeader>
				<ModalBody className="flex-1 flex flex-row">
					<div className="max-w-[650px] flex-1 flex flex-col">
						<ExpenseForm />
					</div>
					<ShoppingListForm />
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
