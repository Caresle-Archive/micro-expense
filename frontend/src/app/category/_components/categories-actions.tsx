import { Button, Input } from "@heroui/react"
import Icons from "../../../components/shared/icons"
import { useCateogryStore } from "../_states/category.state"

const FilterActions = () => {
	const { update } = useCateogryStore(state => state)
	return (
		<div>
			<Button
				color="primary"
				onPress={() => update({ show: true })}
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
		<div className="flex items-center justify-between">
			<FilterActions />
			<SearchActions />
		</div>
	)
}
