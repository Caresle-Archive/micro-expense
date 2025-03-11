import {
	ExpensesDisplayTypes,
	ExpenseView,
	useExpenseViewStore,
} from "../../_states/expense-view.state"
import { Button, ButtonGroup, Tooltip } from "@heroui/react"
import Icons from "../../../../components/shared/icons"

export default function ExpensesDisplayType() {
	const { view, displayType, update } = useExpenseViewStore(state => state)

	if (view !== ExpenseView.Expenses) return <></>

	return (
		<ButtonGroup variant="flat" color="secondary" className="hidden md:block">
			<Tooltip delay={300} content="Cards" color="secondary" placement="bottom">
				<Button
					isIconOnly
					variant={
						displayType === ExpensesDisplayTypes.Cards ? "solid" : "flat"
					}
					onPress={() => update({ displayType: ExpensesDisplayTypes.Cards })}
				>
					<Icons.Misc.Card className="size-4" />
					{/* Cards */}
				</Button>
			</Tooltip>
			<Tooltip delay={300} content="Table" color="secondary" placement="bottom">
				<Button
					isIconOnly
					variant={
						displayType === ExpensesDisplayTypes.Table ? "solid" : "flat"
					}
					onPress={() => update({ displayType: ExpensesDisplayTypes.Table })}
				>
					<Icons.Misc.Table className="size-4" />
					{/* Table */}
				</Button>
			</Tooltip>
		</ButtonGroup>
	)
}
