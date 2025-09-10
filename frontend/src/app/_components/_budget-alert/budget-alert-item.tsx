import {
	Button,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
	Progress,
} from "@heroui/react"
import Icons from "../../../components/shared/icons"
import { useBudgetAlertDeleteStore } from "../../_state/budget-alert-delete.state"
import { useBudgetAlertStore } from "../../_state/budget-alert.state"
import { BudgetAlertEntity } from "../../../entities/budget-alert.entity"
import { useHome } from "../../_hooks/useHome"

export default function BudgetAlertItem({
	budget,
}: {
	budget: BudgetAlertEntity
}) {
	const { homeData } = useHome()
	const { update: updateEdit } = useBudgetAlertStore.getState()
	const { update: updateDelete } = useBudgetAlertDeleteStore.getState()

	const currentTotal = homeData?.general_totals?.total || 0
	const percentage =
		currentTotal >= budget.limitAmount
			? 100
			: (currentTotal / budget.limitAmount) * 100

	const onPressDelete = () => {
		updateDelete({ show: true, item: budget })
	}

	const onPressEdit = () => {
		updateEdit({ show: true, isEdit: true, errors: {}, item: budget })
	}

	return (
		<div className="bg-white w-full rounded-lg p-2 flex flex-col gap-2 dark:bg-foreground-100">
			<div className="flex items-center justify-between">
				<h3 className="font-semibold">{budget.name}</h3>
				<Dropdown>
					<DropdownTrigger>
						<Button isIconOnly size="sm" variant="flat">
							<Icons.Misc.Menu />
						</Button>
					</DropdownTrigger>
					<DropdownMenu aria-label="Options">
						<DropdownItem
							key={"edit"}
							startContent={<Icons.Actions.Edit />}
							onPress={onPressEdit}
						>
							Edit
						</DropdownItem>
						<DropdownItem
							key={"delete"}
							startContent={<Icons.Actions.Delete className="text-danger" />}
							color="danger"
							variant="flat"
							className="text-danger"
							onPress={onPressDelete}
						>
							Delete
						</DropdownItem>
					</DropdownMenu>
				</Dropdown>
			</div>
			<Progress
				aria-label="Budget progress"
				value={percentage}
				color={
					percentage < 70 ? "primary" : percentage < 100 ? "warning" : "danger"
				}
				label={`${currentTotal} / ${budget.limitAmount}`}
			/>
		</div>
	)
}
