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
import { ExpenseEntity } from "../../../entities/expense.entity"
import { useQuery } from "@tanstack/react-query"
import { QueryKeys } from "../../../constants/queryKeys"
import ExpenseService from "../../../services/expenses.service"
import { useMemo } from "react"

const ExpenseItemActions = ({ expense }: { expense: ExpenseEntity }) => {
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
					onPress={() =>
						updateEdit({ show: true, isEdit: true, item: expense })
					}
				>
					Edit expense
				</DropdownItem>
				<DropdownItem
					color="danger"
					key="delete"
					onPress={() => updateDelete({ show: true, item: expense })}
					className="text-red-500"
					startContent={<Icons.Actions.Delete className="size-4" />}
				>
					Delete expense
				</DropdownItem>
			</DropdownMenu>
		</Dropdown>
	)
}

const ExpenseItem = ({ expense }: { expense: ExpenseEntity }) => {
	const { update } = useExpenseStore(state => state)
	return (
		<div className="flex flex-col gap-1 bg-white rounded-lg transition-all ring-0 hover:ring-2 hover:ring-blue-500 group select-none p-1">
			<div className="p-2 h-fit flex items-center gap-2">
				<div className="border rounded-lg p-2 w-fit flex items-center justify-center">
					<Icons.Actions.Add className="size-4" />
				</div>
				<div className="flex justify-between items-center w-full">
					<div
						className="font-semibold w-full group-hover:cursor-pointer"
						onClick={() => update({ show: true, isEdit: true, item: expense })}
					>
						{expense.description}
					</div>
					<ExpenseItemActions expense={expense} />
				</div>
			</div>

			<div
				className="p-2 group-hover:cursor-pointer hover:bg-slate-100 transition-all rounded-lg border-t h-full"
				onClick={() => update({ show: true, isEdit: true, item: expense })}
			>
				<div className="flex items-center justify-between">
					{expense.date}
					<div className="flex items-center gap-1 font-semibold">
						<span>$</span>
						<span>{expense.amount}</span>
						{expense.currency}
					</div>
				</div>
				<p>{expense.notes}</p>
			</div>
		</div>
	)
}
export default function ExpensesList() {
	const QExpenses = useQuery<ExpenseEntity[]>({
		queryKey: [QueryKeys.EXPENSES],
		queryFn: ExpenseService.getExpenses,
	})

	const expenses = useMemo(() => QExpenses?.data ?? [], [QExpenses])

	return (
		<div className="flex-1 flex flex-col gap-2 overflow-y-auto">
			<div>Expenses list</div>
			<div className="bg-slate-200 rounded-lg p-2 flex-1 overflow-y-auto">
				<div className="gap-2 grid grid-cols-4 overflow-y-auto p-1">
					{expenses.map((expense, i) => (
						<ExpenseItem key={i} expense={expense} />
					))}
				</div>
			</div>
		</div>
	)
}
