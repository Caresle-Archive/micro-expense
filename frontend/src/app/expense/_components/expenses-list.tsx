import {
	Button,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
} from "@heroui/react"
import Icons from "../../../components/shared/icons"
import { useExpenseStore } from "../_states/expense.state"
import { useExpenseDeleteStore } from "../_states/expense-delete.state"

const ExpenseItemActions = () => {
	const { update: updateEdit } = useExpenseStore(state => state)
	const { update: updateDelete } = useExpenseDeleteStore(state => state)
	return (
		<Dropdown>
			<DropdownTrigger>
				<Button isIconOnly size="sm" variant="bordered">
					<Icons.Actions.MenuHorizontal className="size-4" />
				</Button>
			</DropdownTrigger>
			<DropdownMenu aria-label="Static Actions">
				<DropdownItem
					key="edit"
					startContent={<Icons.Actions.Edit className="size-4" />}
					onPress={() => updateEdit({ show: true, isEdit: true, item: {} })}
				>
					Edit expense
				</DropdownItem>
				<DropdownItem
					color="danger"
					key="delete"
					onPress={() => updateDelete({ show: true })}
					className="text-red-500"
					startContent={<Icons.Actions.Delete className="size-4" />}
				>
					Delete expense
				</DropdownItem>
			</DropdownMenu>
		</Dropdown>
	)
}

const ExpenseItem = () => {
	const { update } = useExpenseStore(state => state)
	return (
		<div
			className="bg-white rounded-lg p-2 h-fit flex items-center gap-2 transition-all ring-0 hover:ring-2 hover:ring-blue-500 group
			select-none
		"
		>
			<div className="border rounded-lg p-2 w-fit flex items-center justify-center">
				<Icons.Actions.Add className="size-4" />
			</div>
			<div className="flex justify-between items-center w-full">
				<div
					className="font-semibold w-full group-hover:cursor-pointer"
					onClick={() => update({ show: true })}
				>
					Expense 1
				</div>
				<ExpenseItemActions />
			</div>
		</div>
	)
}
export default function ExpensesList() {
	return (
		<div className="flex-1 flex flex-col gap-2 overflow-y-auto">
			<div>Expenses list</div>
			<div className="bg-slate-200 rounded-lg p-2 flex-1 overflow-y-auto">
				<div className="gap-2 grid grid-cols-4 overflow-y-auto p-1">
					{Array.from({ length: 10 }).map((_, i) => (
						<ExpenseItem key={i} />
					))}
				</div>
			</div>
		</div>
	)
}
