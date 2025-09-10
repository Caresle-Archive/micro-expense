import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { QueryKeys } from "../../../constants/queryKeys"
import { useBudgetAlertDeleteStore } from "../../_state/budget-alert-delete.state"
import { BudgetAlertEntity } from "../../../entities/budget-alert.entity"
import BudgetAlertService from "../../../services/budget-alert.service"

export default function BudgetAlertDeleteModal() {
	const { show, update, item } = useBudgetAlertDeleteStore(state => state)

	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (body: BudgetAlertEntity) => {
			if (!body.id) throw new Error("Budget Alert ID is required")
			return BudgetAlertService.deleteBudgetAlert(body.id)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [QueryKeys.BUDGET_ALERTS],
			})
			update({ show: false, item: {} as BudgetAlertEntity })
		},
	})

	const onSubmit = () => {
		mut.mutate(item)
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="dark:text-red-500">
					Delete Budget Alert
				</ModalHeader>
				<ModalBody>
					<p>
						Are you sure you want to delete the budget alert? This action cannot
						be undone.
					</p>

					<div className="bg-slate-100 rounded-lg p-2">
						<div className="bg-white rounded-lg p-2">{item.name}</div>
					</div>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						Cancel
					</Button>
					<Button
						variant="solid"
						color="danger"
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
