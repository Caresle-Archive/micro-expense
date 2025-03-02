import { Button, ButtonGroup, Input } from "@heroui/react"
import Icons from "../../../components/shared/icons"
import { useExpenseStore } from "../_states/expense.state"
import { ExpenseEntity } from "../../../entities/expense.entity"
import { useState } from "react"

const FilterActions = () => {
	const { update } = useExpenseStore(state => state)
	const [selected, setSelected] = useState(0)
	const [selectedView, setSelectedView] = useState(0)

	return (
		<div className="flex items-center gap-2 w-full">
			<Button
				color="primary"
				startContent={<Icons.Actions.Add className="size-4" />}
				onPress={() =>
					update({ show: true, isEdit: false, item: {} as ExpenseEntity })
				}
			>
				Add
			</Button>
			<ButtonGroup variant="flat" color="secondary">
				<Button
					isIconOnly
					variant={selected === 0 ? "solid" : "flat"}
					onPress={() => setSelected(0)}
				>
					<Icons.Misc.Table className="size-4" />
				</Button>
				<Button
					isIconOnly
					variant={selected === 1 ? "solid" : "flat"}
					onPress={() => setSelected(1)}
				>
					<Icons.Misc.Expand className="size-4" />
				</Button>
			</ButtonGroup>
			<ButtonGroup variant="flat" color="primary">
				<Button
					variant={selectedView === 0 ? "solid" : "flat"}
					onPress={() => setSelectedView(0)}
					startContent={<Icons.Misc.Table className="size-4" />}
				>
					Expenses
				</Button>
				<Button
					variant={selectedView === 1 ? "solid" : "flat"}
					onPress={() => setSelectedView(1)}
					startContent={<Icons.Misc.Expand className="size-4" />}
				>
					Reports
				</Button>
			</ButtonGroup>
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
