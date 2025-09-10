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

export default function BudgetAlertItem() {
	const { update: updateDelete } = useBudgetAlertDeleteStore.getState()

	const onPressDelete = () => {
		updateDelete({ show: true })
	}

	return (
		<div className="bg-white w-full rounded-lg p-2 flex flex-col gap-2">
			<div className="flex items-center justify-between">
				<h3 className="font-semibold">Budget Title</h3>
				<Dropdown>
					<DropdownTrigger>
						<Button isIconOnly size="sm" variant="flat">
							<Icons.Misc.Menu />
						</Button>
					</DropdownTrigger>
					<DropdownMenu aria-label="Options">
						<DropdownItem key={"edit"} startContent={<Icons.Actions.Edit />}>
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
			<Progress aria-label="Budget progress" value={75} />
		</div>
	)
}
