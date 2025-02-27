import { Button, Input } from "@heroui/react"
import Icons from "../../../components/shared/icons"

const FilterActions = () => {
	return (
		<div>
			<Button
				color="primary"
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

export default function ExpensesActions() {
	return (
		<div className="flex justify-between items-center">
			<FilterActions />
			<SearchActions />
		</div>
	)
}
