import { useState } from "react"
import { Button, Input, Tooltip } from "@heroui/react"
import Icons from "../../../../components/shared/icons"
import { useExpenseStore } from "../../_states/expense.state"
import { SpecialCategoryTypes } from "../../../../constants/special_categories"

const FuelEntry = ({ onRemove }: { onRemove: () => void }) => {
	return (
		<div className="flex items-center gap-2">
			<Input label="Station" onFocus={e => e.target.select()} />
			<Input
				label="Amount"
				type="number"
				min={0}
				onFocus={e => e.target.select()}
			/>
			<Tooltip content="Remove" color="danger" placement="bottom" delay={300}>
				<Button
					isIconOnly
					size="sm"
					color="danger"
					variant="flat"
					onPress={onRemove}
				>
					<Icons.Actions.Remove className="size-4" />
				</Button>
			</Tooltip>
		</div>
	)
}

const FuelTable = () => {
	const [items, setItems] = useState<object[]>([{}])
	const onAdd = () => {
		setItems([...items, {}])
	}

	const onRemove = () => {
		setItems(items.slice(0, -1))
	}

	return (
		<div className="w-full flex-1 p-2 overflow-y-auto flex flex-col bg-white rounded-lg dark:bg-foreground-50">
			<div className="flex flex-col gap-2 overflow-y-auto p-2 flex-1">
				{items.map((_, i) => (
					<FuelEntry key={i} onRemove={onRemove} />
				))}
			</div>
			<div className="p-2">
				<Button
					size="sm"
					color="primary"
					variant="flat"
					className="w-full"
					onPress={onAdd}
				>
					<Icons.Actions.Add className="size-4" />
					Add
				</Button>
			</div>
		</div>
	)
}
export default function FuelForm() {
	const [showTable, setShowTable] = useState(false)
	const { optionsModalShow } = useExpenseStore(state => state)

	if (optionsModalShow.view !== SpecialCategoryTypes.Fuel) return <></>
	if (!optionsModalShow.show) return <></>

	const EmptyState = () => {
		return (
			<>
				<Icons.CategoryIcons.Fuel className="size-32" />
				Please Add your fuel entries here
				<Button
					startContent={<Icons.Actions.Add className="size-5" />}
					onPress={() => setShowTable(true)}
				>
					Add
				</Button>
			</>
		)
	}

	return (
		<div className="flex-1 rounded-lg bg-foreground-100 dark:bg-foreground-100 p-2 flex overflow-y-auto">
			<div className="flex-1 flex justify-center items-center flex-col text-foreground-500 text-center overflow-y-auto">
				{!showTable && <EmptyState />}
				{showTable && <FuelTable />}
			</div>
		</div>
	)
}
