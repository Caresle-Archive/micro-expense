import { Select, SelectItem } from "@heroui/react"
import { useExpenses } from "../../_hooks/expenses-provider"

export default function FilterByYear() {
	const {
		selectedYear,
		setSelectedYear,
		setSelectedQuarter,
		setSelectedMonth,
	} = useExpenses()

	return (
		<div className="w-1/4">
			<Select
				aria-label="Year"
				placeholder="Year"
				selectedKeys={[selectedYear?.toString() || ""]}
				onSelectionChange={keys => {
					if (keys.currentKey === null) return
					setSelectedYear(keys.currentKey as unknown as number)
					setSelectedQuarter(null)
					setSelectedMonth(null)
				}}
			>
				<SelectItem
					textValue="2025"
					key="2025"
					className="dark:text-foreground-500"
				>
					2025
				</SelectItem>
				<SelectItem
					textValue="2024"
					key="2024"
					className="dark:text-foreground-500"
				>
					2024
				</SelectItem>
				<SelectItem
					textValue="2023"
					key="2023"
					className="dark:text-foreground-500"
				>
					2023
				</SelectItem>
				<SelectItem
					textValue="2022"
					key="2022"
					className="dark:text-foreground-500"
				>
					2022
				</SelectItem>
			</Select>
		</div>
	)
}
