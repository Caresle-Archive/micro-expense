import {
	ExpensesTimeFrameTypes,
	ExpenseView,
	useExpenseViewStore,
} from "../../_states/expense-view.state"
import { Button, ButtonGroup, Select, SelectItem } from "@heroui/react"
import Icons from "../../../../components/shared/icons"

const TimeFrameOptions = () => {
	const { timeFrame, update } = useExpenseViewStore(state => state)

	return (
		<ButtonGroup variant="flat" className="hidden md:block">
			<Button
				variant={timeFrame === ExpensesTimeFrameTypes.Month ? "solid" : "flat"}
				onPress={() => update({ timeFrame: ExpensesTimeFrameTypes.Month })}
				startContent={<Icons.Misc.Calendar className="size-4" />}
			>
				Month
			</Button>
			<Button
				variant={
					timeFrame === ExpensesTimeFrameTypes.Quarter ? "solid" : "flat"
				}
				onPress={() => update({ timeFrame: ExpensesTimeFrameTypes.Quarter })}
				startContent={<Icons.Misc.Calendar className="size-4" />}
			>
				Quarter
			</Button>
			<Button
				variant={timeFrame === ExpensesTimeFrameTypes.Year ? "solid" : "flat"}
				onPress={() => update({ timeFrame: ExpensesTimeFrameTypes.Year })}
				startContent={<Icons.Misc.Calendar className="size-4" />}
			>
				Year
			</Button>
		</ButtonGroup>
	)
}

const FilterByQuarter = () => {
	return (
		<div className="w-1/4">
			<Select aria-label="Quarter" placeholder="Quarter">
				<SelectItem textValue="Q1" key="1" className="dark:text-foreground-500">
					Q1
				</SelectItem>
				<SelectItem textValue="Q2" key="2" className="dark:text-foreground-500">
					Q2
				</SelectItem>
				<SelectItem textValue="Q3" key="3" className="dark:text-foreground-500">
					Q3
				</SelectItem>
				<SelectItem textValue="Q4" key="4" className="dark:text-foreground-500">
					Q4
				</SelectItem>
			</Select>
		</div>
	)
}

const FilterByYear = () => {
	return (
		<div className="w-1/4">
			<Select aria-label="Year" placeholder="Year">
				<SelectItem
					textValue="2025"
					key="1"
					className="dark:text-foreground-500"
				>
					2025
				</SelectItem>
				<SelectItem
					textValue="2024"
					key="2"
					className="dark:text-foreground-500"
				>
					2024
				</SelectItem>
				<SelectItem
					textValue="2023"
					key="3"
					className="dark:text-foreground-500"
				>
					2023
				</SelectItem>
				<SelectItem
					textValue="2022"
					key="4"
					className="dark:text-foreground-500"
				>
					2022
				</SelectItem>
			</Select>
		</div>
	)
}

const FilterByMonth = () => {
	const months = [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December",
	]

	return (
		<div className="w-1/4">
			<Select aria-label="Month" placeholder="Month">
				{months.map(month => {
					return (
						<SelectItem
							textValue={month}
							key={month}
							className="dark:text-foreground-500"
						>
							{month}
						</SelectItem>
					)
				})}
			</Select>
		</div>
	)
}

const FiltersByTimeFrame = () => {
	const { timeFrame } = useExpenseViewStore(state => state)

	if (timeFrame === ExpensesTimeFrameTypes.Month) return <FilterByMonth />
	if (timeFrame === ExpensesTimeFrameTypes.Quarter) return <FilterByQuarter />
	if (timeFrame === ExpensesTimeFrameTypes.Year) return <FilterByYear />

	return <></>
}

export default function TimeFrameActions() {
	const { view } = useExpenseViewStore(state => state)

	if (view !== ExpenseView.Expenses) return <></>

	return (
		<>
			<TimeFrameOptions />
			<FiltersByTimeFrame />
		</>
	)
}
