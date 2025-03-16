import { Autocomplete, AutocompleteItem, Checkbox, Input } from "@heroui/react"
import { useExpenseStore } from "../../_states/expense.state"
import { SpecialCategoryTypes } from "../../../../constants/special_categories"
import Icons from "../../../../components/shared/icons"

const FuelTable = () => {
	return (
		<div className="w-full flex-1 p-2 overflow-y-auto flex flex-col bg-white rounded-lg dark:bg-foreground-50 gap-2">
			<Autocomplete
				label="Station"
				items={[
					{ id: 1, name: "Fuel Station 1" },
					{ id: 2, name: "Fuel Station 2" },
				]}
				itemID="id"
			>
				{station => (
					<AutocompleteItem
						key={station?.id}
						className="dark:text-foreground-500"
					>
						{station?.name}
					</AutocompleteItem>
				)}
			</Autocomplete>
			<Autocomplete
				label="Vehicle"
				items={[
					{ id: 1, name: "Vehicle 1" },
					{ id: 2, name: "Vehicle 2" },
				]}
				itemID="id"
			>
				{station => (
					<AutocompleteItem
						key={station?.id}
						className="dark:text-foreground-500"
						startContent={<Icons.Misc.Car />}
					>
						{station?.name}
					</AutocompleteItem>
				)}
			</Autocomplete>
			<Input
				label="Kilometers"
				onFocus={e => e.target.select()}
				type="number"
				min={0}
			/>
			<Input
				label="Liters"
				type="number"
				min={0}
				onFocus={e => e.target.select()}
			/>

			<div className="flex flex-col gap-1 items-start">
				<h3>Fuel Type</h3>
				<div className="flex items-center w-full gap-2">
					<Checkbox>Normal</Checkbox>
					<Checkbox>Premium</Checkbox>
					<Checkbox>Other</Checkbox>
				</div>
			</div>
		</div>
	)
}
export default function FuelForm() {
	const { optionsModalShow } = useExpenseStore(state => state)

	if (optionsModalShow.view !== SpecialCategoryTypes.Fuel) return <></>
	if (!optionsModalShow.show) return <></>

	return (
		<div className="flex-1 rounded-lg bg-foreground-100 dark:bg-foreground-100 p-2 flex overflow-y-auto">
			<div className="flex-1 flex justify-center items-center flex-col text-foreground-500 text-center overflow-y-auto">
				<FuelTable />
			</div>
		</div>
	)
}
