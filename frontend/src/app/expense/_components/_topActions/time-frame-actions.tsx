import {
	ExpensesTimeFrameTypes,
	ExpenseView,
	useExpenseViewStore,
} from "../../_states/expense-view.state"
import {
	Button,
	ButtonGroup,
	Dropdown,
	DropdownItem,
	DropdownMenu,
	DropdownTrigger,
	Select,
	SelectItem,
} from "@heroui/react"
import Icons from "../../../../components/shared/icons"
import { useNavbar } from "../../../../hook/use-navbar"
import FilterByQuarter from "./filter-by-quarter"
import FilterByYear from "./filter-by-year"

const TimeFrameOptions = () => {
	const { timeFrame, update } = useExpenseViewStore(state => state)
	const { isOpen } = useNavbar()

	const onTimeFrameChange = (newTimeFrame: ExpensesTimeFrameTypes) => {
		update({ timeFrame: newTimeFrame })
	}

	const TimeFrameButton = () => {
		return (
			<ButtonGroup variant="flat" className="hidden md:block">
				<Button
					variant={
						timeFrame === ExpensesTimeFrameTypes.Month ? "solid" : "flat"
					}
					onPress={() => onTimeFrameChange(ExpensesTimeFrameTypes.Month)}
					startContent={<Icons.Misc.Calendar className="size-4" />}
				>
					Month
				</Button>
				<Button
					variant={
						timeFrame === ExpensesTimeFrameTypes.Quarter ? "solid" : "flat"
					}
					onPress={() => onTimeFrameChange(ExpensesTimeFrameTypes.Quarter)}
					startContent={<Icons.Misc.Calendar className="size-4" />}
				>
					Quarter
				</Button>
				<Button
					variant={timeFrame === ExpensesTimeFrameTypes.Year ? "solid" : "flat"}
					onPress={() => onTimeFrameChange(ExpensesTimeFrameTypes.Year)}
					startContent={<Icons.Misc.Calendar className="size-4" />}
				>
					Year
				</Button>
			</ButtonGroup>
		)
	}

	const TimeFramerDropdown = () => {
		return (
			<Dropdown>
				<DropdownTrigger>
					<Button
						variant="flat"
						startContent={<Icons.Misc.Calendar className="size-4" />}
					>
						{timeFrame}
					</Button>
				</DropdownTrigger>
				<DropdownMenu aria-label="Time Frame Options">
					<DropdownItem
						className="flex items-center gap-2 dark:text-foreground"
						key={ExpensesTimeFrameTypes.Month}
						onPress={() => onTimeFrameChange(ExpensesTimeFrameTypes.Month)}
						startContent={<Icons.Misc.Calendar className="size-4" />}
					>
						Month
					</DropdownItem>
					<DropdownItem
						className="flex items-center gap-2 dark:text-foreground"
						key={ExpensesTimeFrameTypes.Quarter}
						onPress={() => onTimeFrameChange(ExpensesTimeFrameTypes.Quarter)}
						startContent={<Icons.Misc.Calendar className="size-4" />}
					>
						Quarter
					</DropdownItem>
					<DropdownItem
						className="flex items-center gap-2 dark:text-foreground"
						key={ExpensesTimeFrameTypes.Year}
						onPress={() => onTimeFrameChange(ExpensesTimeFrameTypes.Year)}
						startContent={<Icons.Misc.Calendar className="size-4" />}
					>
						Year
					</DropdownItem>
				</DropdownMenu>
			</Dropdown>
		)
	}
	return <>{!isOpen ? <TimeFrameButton /> : <TimeFramerDropdown />}</>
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
