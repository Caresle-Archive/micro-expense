import { useState } from "react"
import {
	ExpenseView,
	useExpenseViewStore,
} from "../../_states/expense-view.state"
import { Button, ButtonGroup } from "@heroui/react"
import Icons from "../../../../components/shared/icons"

export default function TimeFrameActions() {
	const { view } = useExpenseViewStore(state => state)
	const [selectedView, setSelectedView] = useState(0)

	if (view !== ExpenseView.Expenses) return <></>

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
