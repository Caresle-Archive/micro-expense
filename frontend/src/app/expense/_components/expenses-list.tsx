import { Button } from "@heroui/react"
import Icons from "../../../components/shared/icons"

const ExpenseItem = () => {
	return (
		<div className="bg-white rounded-lg p-2 h-fit flex items-center gap-2 transition-all ring-0 hover:ring-2 hover:ring-blue-500 group">
			<div className="border rounded-lg p-2 w-fit flex items-center justify-center">
				<Icons.Actions.Add className="size-4" />
			</div>
			<div className="flex justify-between items-center w-full">
				<div className="font-semibold w-full group-hover:cursor-pointer">
					Expense 1
				</div>
				<Button isIconOnly size="sm" variant="ghost">
					<Icons.Actions.MenuHorizontal className="size-4" />
				</Button>
			</div>
		</div>
	)
}
export default function ExpensesList() {
	return (
		<div className="flex-1 flex flex-col gap-2">
			<div>Expenses list</div>
			<div className="bg-slate-200 rounded-lg p-2 flex-1">
				<div className="gap-2 grid grid-cols-4">
					{Array.from({ length: 10 }).map((_, i) => (
						<ExpenseItem key={i} />
					))}
				</div>
			</div>
		</div>
	)
}
