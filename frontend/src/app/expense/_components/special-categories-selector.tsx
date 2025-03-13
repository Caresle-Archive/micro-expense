import { Checkbox } from "@heroui/react"
import { useExpenseStore } from "../_states/expense.state"
import { SPECIAL_CATEGORIES_LIST } from "../../../constants/special_categories"

export default function SpecialCategoriesSelector() {
	const { update, optionsModalShow } = useExpenseStore(state => state)

	const onChange = category => {
		if (category.view === optionsModalShow.view) {
			update({
				optionsModalShow: {
					show: false,
					view: null,
				},
			})
			return
		}

		update({
			optionsModalShow: {
				show: true,
				view: category.view,
			},
		})
	}

	return (
		<div className="flex items-center gap-2 w-full">
			{SPECIAL_CATEGORIES_LIST.map(category => (
				<Checkbox
					key={category.id}
					onChange={() => onChange(category)}
					isSelected={optionsModalShow.view === category.view}
				>
					{category.name}
				</Checkbox>
			))}
		</div>
	)
}
