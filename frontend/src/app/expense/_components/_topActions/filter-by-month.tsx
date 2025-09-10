import { Select, SelectItem } from "@heroui/react"
import { monthsList } from "../../../../constants/months"
import { useExpenses } from "../../_hooks/expenses-provider"

export default function FilterByMonth() {
	const {
		selectedMonth,
		setSelectedMonth,
		setSelectedQuarter,
		setSelectedYear,
	} = useExpenses()

	return (
		<div className="w-1/4">
			<Select
				aria-label="Month"
				placeholder="Month"
				selectedKeys={[selectedMonth || ""]}
				onSelectionChange={keys => {
					if (keys.currentKey === null) return
					setSelectedMonth(keys.currentKey as string)
					setSelectedQuarter(null)
					setSelectedYear(null)
				}}
			>
				{monthsList.map(month => {
					return (
						<SelectItem
							textValue={month}
							key={month}
							className="dark:text-foreground-500"
						>
							{month}
						</SelectItem>
					)
				})}
			</Select>
		</div>
	)
}
