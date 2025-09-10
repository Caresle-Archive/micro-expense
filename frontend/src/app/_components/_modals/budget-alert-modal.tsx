import {
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { QueryKeys } from "../../../constants/queryKeys"
import { BudgetAlertEntity } from "../../../entities/budget-alert.entity"
import BudgetAlertService from "../../../services/budget-alert.service"
import { useBudgetAlertStore } from "../../_state/budget-alert.state"
import { budgetAlertSchema } from "../../../validators/budget-alert.validator"
import z from "zod"
import { toast } from "sonner"

export default function BudgetAlertModal() {
	const { show, update, item, isEdit, errors } = useBudgetAlertStore(
		state => state
	)
	const isInvalid = Object.keys(errors).length > 0

	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (body: BudgetAlertEntity) => {
			if (isEdit) {
				return BudgetAlertService.updateBudgetAlert(body)
			}
			return BudgetAlertService.createBudgetAlert(body)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [QueryKeys.BUDGET_ALERTS],
			})
			update({ show: false, item: {} as BudgetAlertEntity })
		},
	})

	const onSubmit = () => {
		if (!isEdit) item.id = 0

		const validated = budgetAlertSchema.safeParse(item)
		if (!validated.success) {
			const errors = z.flattenError(validated.error).fieldErrors
			toast.error("Validation errors")
			update({ errors })
			return
		}

		mut.mutate({ id: item.id, userId: item.userId, ...validated.data })
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader>Budget Alert</ModalHeader>
				<ModalBody>
					<Input
						isInvalid={isInvalid && !!errors.name?.length}
						errorMessage={errors.name?.[0]}
						label="Name"
						value={item.name || ""}
						onChange={e => update({ item: { ...item, name: e.target.value } })}
					/>

					<Input
						isInvalid={isInvalid && !!errors.limitAmount?.length}
						errorMessage={errors.limitAmount?.[0]}
						type="number"
						label="Threshold Amount"
						value={item.limitAmount?.toString() || ""}
						onChange={e =>
							update({ item: { ...item, limitAmount: Number(e.target.value) } })
						}
						step={0.01}
						min={0}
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
