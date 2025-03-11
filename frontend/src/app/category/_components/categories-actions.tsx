import { Button, Input } from "@heroui/react"
import Icons from "../../../components/shared/icons"
import { useCateogryStore } from "../_states/category.state"
import { CategoryEntity } from "../../../entities/category.entity"

const FilterActions = () => {
	const { update } = useCateogryStore(state => state)
	return (
		<div>
			<Button
				color="primary"
				onPress={() =>
					update({ show: true, item: {} as CategoryEntity, isEdit: false })
				}
				startContent={<Icons.Actions.Add className="size-4" />}
			>
				Add
			</Button>
		</div>
	)
}

const SearchActions = () => {
	return (
		<div className="w-1/3">
			<Input
				startContent={<Icons.Actions.Search className="size-4" />}
				placeholder="Search"
			/>
		</div>
	)
}

export default function CategoriesActions() {
	return (
		<div className="flex items-center justify-between dark:bg-foreground-50 p-2 rounded-lg">
			<FilterActions />
			<SearchActions />
		</div>
	)
}
