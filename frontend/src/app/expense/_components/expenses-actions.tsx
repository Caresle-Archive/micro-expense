import { Button, ButtonGroup, Input } from "@heroui/react"
import Icons from "../../../components/shared/icons"
import { useExpenseStore } from "../_states/expense.state"
import { ExpenseEntity } from "../../../entities/expense.entity"
import { useEffect, useState } from "react"
import { useExpenses } from "../_hooks/expenses-provider"

const ExpensesDisplayType = () => {
	const [selected, setSelected] = useState(0)

	return (
		<ButtonGroup variant="flat" color="secondary" className="hidden md:block">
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
	)
}

const ExpenseTab = () => {
	const [selectedView, setSelectedView] = useState(0)

	return (
		<ButtonGroup variant="flat" color="primary" className="hidden md:block">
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
			<Button
				variant={selectedView === 2 ? "solid" : "flat"}
				onPress={() => setSelectedView(2)}
				startContent={<Icons.Misc.Wallet className="size-4" />}
			>
				Wallets
			</Button>
		</ButtonGroup>
	)
}

const TimeFrameActions = () => {
	const [selectedView, setSelectedView] = useState(0)

	return (
		<ButtonGroup variant="flat" className="hidden md:block">
			<Button
				variant={selectedView === 0 ? "solid" : "flat"}
				onPress={() => setSelectedView(0)}
				startContent={<Icons.Misc.Calendar className="size-4" />}
			>
				Month
			</Button>
			<Button
				variant={selectedView === 1 ? "solid" : "flat"}
				onPress={() => setSelectedView(1)}
				startContent={<Icons.Misc.Calendar className="size-4" />}
			>
				Quarter
			</Button>
			<Button
				variant={selectedView === 2 ? "solid" : "flat"}
				onPress={() => setSelectedView(2)}
				startContent={<Icons.Misc.Calendar className="size-4" />}
			>
				Year
			</Button>
		</ButtonGroup>
	)
}

const FilterActions = () => {
	const { update } = useExpenseStore(state => state)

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
			<ExpensesDisplayType />
			<ExpenseTab />
			<TimeFrameActions />
		</div>
	)
}

const SearchActions = () => {
	const { setExpenses, originalExpenses } = useExpenses()
	const [search, setSearch] = useState("")

	useEffect(() => {
		setExpenses(
			originalExpenses.filter(expense =>
				expense.description?.toLowerCase().includes(search.toLowerCase())
			)
		)
	}, [search, originalExpenses])

	return (
		<div className="w-full md:w-1/3">
			<Input
				value={search}
				onChange={e => setSearch(e.target.value)}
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
