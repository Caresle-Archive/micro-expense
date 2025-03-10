import {
	ExpensesTimeFrameTypes,
	ExpenseView,
	useExpenseViewStore,
} from "../../_states/expense-view.state"
import { Button, ButtonGroup } from "@heroui/react"
import Icons from "../../../../components/shared/icons"

export default function TimeFrameActions() {
	const { view, timeFrame, update } = useExpenseViewStore(state => state)

	if (view !== ExpenseView.Expenses) return <></>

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
