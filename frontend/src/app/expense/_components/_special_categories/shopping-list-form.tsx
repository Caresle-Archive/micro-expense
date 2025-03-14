import { Button } from "@heroui/react"
import Icons from "../../../../components/shared/icons"
import { useExpenseStore } from "../../_states/expense.state"
import { SpecialCategoryTypes } from "../../../../constants/special_categories"

export default function ShoppingListForm() {
	const { optionsModalShow } = useExpenseStore(state => state)

	if (optionsModalShow.view !== SpecialCategoryTypes.ShoppingList) return <></>
	if (!optionsModalShow.show) return <></>

	return (
		<div className="flex-1 rounded-lg bg-foreground-100 dark:bg-foreground-100 p-2 flex">
			<div className="flex-1 flex justify-center items-center flex-col text-foreground-500 text-center">
				<Icons.CategoryIcons.Food className="size-32" />
				Please Add your shopping list here
				<Button startContent={<Icons.Actions.Add className="size-5" />}>
					Add
				</Button>
			</div>
		</div>
	)
}
