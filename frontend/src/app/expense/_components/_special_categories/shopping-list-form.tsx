import { Button, Input } from "@heroui/react"
import Icons from "../../../../components/shared/icons"
import { useExpenseStore } from "../../_states/expense.state"
import { SpecialCategoryTypes } from "../../../../constants/special_categories"
import { useState } from "react"

const ShoppingListTable = () => {
	const [items, setItems] = useState<{ value: number; label: string }[]>([
		{ value: 0, label: "" },
	])

	return (
		<div className="w-full flex-1 flex flex-col justify-between gap-2 overflow-y-auto">
			<div className="flex-1 rounded-lg flex p-2 flex-col gap-2 overflow-y-auto bg-white dark:bg-foreground-50">
				{items.map((_, i) => (
					<div key={i} className="w-full flex gap-2 items-center">
						<Input label="Item" />
						<Input label="Quantity" type="number" min={0} />
						<Button
							isIconOnly
							size="sm"
							color="danger"
							variant="flat"
							onPress={() => setItems(items.filter((_, a) => a !== i))}
						>
							<Icons.Actions.Remove className="size-5" />
						</Button>
					</div>
				))}
			</div>
			<Button
				className="w-full"
				color="primary"
				variant="flat"
				onPress={() => setItems([...items, { label: "", value: 0 }])}
			>
				<Icons.Actions.Add className="size-5" />
				Add
			</Button>
		</div>
	)
}

export default function ShoppingListForm() {
	const [showItems, setShowItems] = useState(false)
	const { optionsModalShow } = useExpenseStore(state => state)

	if (optionsModalShow.view !== SpecialCategoryTypes.ShoppingList) return <></>
	if (!optionsModalShow.show) return <></>

	const EmptyState = () => {
		return (
			<>
				<Icons.CategoryIcons.Food className="size-32" />
				Please Add your shopping list here
				<Button
					startContent={<Icons.Actions.Add className="size-5" />}
					onPress={() => setShowItems(true)}
				>
					Add
				</Button>
			</>
		)
	}

	return (
		<div className="flex-1 rounded-lg bg-foreground-100 dark:bg-foreground-100 p-2 flex">
			<div className="flex-1 flex justify-center items-center flex-col text-foreground-500 text-center">
				{!showItems && <EmptyState />}
				{showItems && <ShoppingListTable />}
			</div>
		</div>
	)
}
