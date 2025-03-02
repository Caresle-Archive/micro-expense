import { Button, Input } from "@heroui/react"
import Icons from "../../../components/shared/icons"
import { useExpenseStore } from "../_states/expense.state"
import { ExpenseEntity } from "../../../entities/expense.entity"

const FilterActions = () => {
	const { update } = useExpenseStore(state => state)
	return (
		<div>
			<Button
				color="primary"
				startContent={<Icons.Actions.Add className="size-4" />}
				onPress={() =>
					update({ show: true, isEdit: false, item: {} as ExpenseEntity })
				}
			>
				Add
			</Button>
		</div>
	)
}

const SearchActions = () => {
	return (
		<div className="w-1/3">
			<Input
				startContent={<Icons.Actions.Search className="size-4" />}
				placeholder="Search"
			/>
		</div>
	)
}

export default function ExpensesActions() {
	return (
		<div className="flex justify-between items-center">
			<FilterActions />
			<SearchActions />
		</div>
	)
}
