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
} from "@heroui/react"
import Icons from "../../../../components/shared/icons"
import { useNavbar } from "../../../../hook/use-navbar"
import FilterByQuarter from "./filter-by-quarter"
import FilterByYear from "./filter-by-year"
import FilterByMonth from "./filter-by-month"
import { useExpenses } from "../../_hooks/expenses-provider"
import moment from "moment"
import { monthsList } from "../../../../constants/months"

const TimeFrameOptions = () => {
	const { timeFrame, update } = useExpenseViewStore(state => state)
	const { setSelectedMonth, setSelectedQuarter, setSelectedYear } =
		useExpenses()
	const { isOpen } = useNavbar()

	const onTimeFrameChange = (newTimeFrame: ExpensesTimeFrameTypes) => {
		update({ timeFrame: newTimeFrame })
		if (newTimeFrame === ExpensesTimeFrameTypes.Month) {
			const currentMonth = monthsList[moment().month()]
			setSelectedMonth(currentMonth)
			setSelectedQuarter(null)
			setSelectedYear(null)
		}

		if (newTimeFrame === ExpensesTimeFrameTypes.Quarter) {
			const currentQuarter = moment().quarter()
			setSelectedQuarter(currentQuarter)
			setSelectedMonth(null)
			setSelectedYear(null)
		}

		if (newTimeFrame === ExpensesTimeFrameTypes.Year) {
			const currentYear = moment().year()
			setSelectedYear(currentYear)
			setSelectedMonth(null)
			setSelectedQuarter(null)
		}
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
