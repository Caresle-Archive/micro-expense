import Icons from "../../../components/shared/icons"
import { twMerge } from "tailwind-merge"
import { APP_CATEGORY_STYLES } from "../../../constants/styles"
import { useExpenseStore } from "../_states/expense.state"
import { ExpenseEntity } from "../../../entities/expense.entity"
import { useExpenseDeleteStore } from "../_states/expense-delete.state"
import {
	Button,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
	Tooltip,
} from "@heroui/react"
import { useExpenseDetailsStore } from "../_states/expense-details.state"
import { useState } from "react"
import moment from "moment"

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
					className="dark:text-foreground-500"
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

export default function ExpenseItem({ expense }: { expense: ExpenseEntity }) {
	const [selected, setSelected] = useState(false)
	const { update } = useExpenseStore(state => state)
	const { update: updateDetails } = useExpenseDetailsStore(state => state)

	const ExpenseIcon = () => {
		if (!expense?.category?.icon)
			return (
				<div className="border rounded-lg p-2 w-fit flex items-center justify-center">
					<Icons.Actions.Add className="size-4" />
				</div>
			)

		const IconSelected =
			Icons.CategoryIcons[
				expense?.category?.icon as keyof typeof Icons.CategoryIcons
			]

		if (selected)
			return (
				<div
					className="border rounded-lg p-2 w-fit flex items-center justify-center cursor-pointer bg-purple-500 text-white border-purple-500"
					onClick={() => setSelected(!selected)}
				>
					<Icons.Actions.Check className="size-4" />
				</div>
			)

		return (
			<div
				onClick={() => setSelected(!selected)}
				className={twMerge(
					"border rounded-lg p-2 w-fit flex items-center justify-center cursor-pointer",
					expense.category?.color === APP_CATEGORY_STYLES.EMERALD &&
						"bg-emerald-400 border-emerald-400 text-white font-semibold",
					expense.category?.color === APP_CATEGORY_STYLES.AMBER &&
						"bg-amber-400 border-amber-400 text-white font-semibold",
					expense.category?.color === APP_CATEGORY_STYLES.PINK &&
						"bg-pink-400 border-pink-400 text-white font-semibold",
					expense.category?.color === APP_CATEGORY_STYLES.SLATE &&
						"bg-slate-400 border-slate-400 text-white font-semibold",
					expense.category?.color === APP_CATEGORY_STYLES.INDIGO &&
						"bg-indigo-400 border-indigo-400 text-white font-semibold",
					expense.category?.color === APP_CATEGORY_STYLES.EMERALD &&
						"bg-emerald-500 border-emerald-500 text-white font-semibold",
					expense.category?.color === APP_CATEGORY_STYLES.TEAL &&
						"bg-teal-500 border-teal-500 text-white font-semibold",
					expense.category?.color === APP_CATEGORY_STYLES.RED &&
						"bg-red-500 border-red-500 text-white font-semibold"
				)}
			>
				<IconSelected className="size-4" />
			</div>
		)
	}

	const Notes = () => {
		if (expense.notes?.length <= 0 || !expense.notes) return <></>
		return (
			<div>
				<div className="font-semibold">Notes</div>
				<p>{expense.notes}</p>
			</div>
		)
	}

	const ImageFile = () => {
		if (!expense.filePath) return <></>
		return (
			<div className="flex-1 flex justify-end items-end">
				<Tooltip
					content="Image upload to expense"
					placement="bottom"
					className="dark:text-foreground-500"
				>
					<div className="border-0 hover:broder rounded-lg p-2 hover:bg-white transition-all dark:hover:bg-foreground-50">
						<Icons.Misc.Image className="size-6" />
					</div>
				</Tooltip>
			</div>
		)
	}

	return (
		<div
			className={twMerge(
				`
				flex flex-col gap-1 bg-white rounded-lg transition-all ring-0 hover:ring-2 hover:ring-blue-500 group select-none p-1 dark:bg-foreground-50
			`,
				selected &&
					"ring-2 ring-purple-500/50 dark:hover:bg-purple-900/10 hover:ring-purple-500"
			)}
		>
			<div className="p-2 h-fit flex items-center gap-2">
				<ExpenseIcon />
				<div className="flex justify-between items-center w-full h-full gap-1">
					<div
						className="font-semibold w-full group-hover:cursor-pointer hover:bg-slate-100 transition-all rounded-lg h-full flex items-center p-1
						dark:hover:bg-foreground-100
						"
						onClick={() => update({ show: true, isEdit: true, item: expense })}
					>
						{expense.description}
					</div>
					<ExpenseItemActions expense={expense} />
				</div>
			</div>

			<div
				className="p-2 group-hover:cursor-pointer hover:bg-slate-100 transition-all rounded-lg border-t h-full flex flex-col dark:border-t-foreground-100
					dark:hover:bg-foreground-100
				"
				onClick={() => updateDetails({ show: true, item: expense })}
			>
				<div className="flex items-center justify-between">
					{expense.date && moment.utc(expense.date).format("YYYY-MM-DD")}
					<div className="flex items-center gap-1 font-semibold">
						<span>$</span>
						<span>{expense.amount}</span>
						{expense.currencyData?.symbol}
					</div>
				</div>
				<Notes />
				<ImageFile />
			</div>
		</div>
	)
}
