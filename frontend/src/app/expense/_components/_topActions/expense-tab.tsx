import { Button, ButtonGroup } from "@heroui/react"
import {
	ExpenseView,
	useExpenseViewStore,
} from "../../_states/expense-view.state"
import Icons from "../../../../components/shared/icons"

export default function ExpenseTab() {
	const { view, update } = useExpenseViewStore(state => state)

	return (
		<ButtonGroup variant="flat" color="primary" className="hidden md:block">
			<Button
				variant={view === ExpenseView.Expenses ? "solid" : "flat"}
				onPress={() => update({ view: ExpenseView.Expenses })}
				startContent={<Icons.Misc.Table className="size-4" />}
			>
				Expenses
			</Button>
			<Button
				variant={view === ExpenseView.Wallets ? "solid" : "flat"}
				onPress={() => update({ view: ExpenseView.Wallets })}
				startContent={<Icons.Misc.Wallet className="size-4" />}
			>
				Wallets
			</Button>
			{/* <Button
				variant={view === ExpenseView.Reports ? "solid" : "flat"}
				onPress={() => update({ view: ExpenseView.Reports })}
				startContent={<Icons.Misc.Expand className="size-4" />}
			>
				Reports
			</Button> */}
		</ButtonGroup>
	)
}
