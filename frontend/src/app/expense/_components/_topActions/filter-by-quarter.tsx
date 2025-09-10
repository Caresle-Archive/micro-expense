import { Select, SelectItem } from "@heroui/react"
import { useExpenses } from "../../_hooks/expenses-provider"

export default function FilterByQuarter() {
	const {
		selectedQuarter,
		setSelectedMonth,
		setSelectedYear,
		setSelectedQuarter,
	} = useExpenses()

	return (
		<div className="w-1/4">
			<Select
				aria-label="Quarter"
				placeholder="Quarter"
				selectedKeys={[selectedQuarter?.toString() || ""]}
				onSelectionChange={keys => {
					if (keys.currentKey === null) return
					setSelectedQuarter(keys.currentKey as unknown as number)
					setSelectedMonth(null)
					setSelectedYear(null)
				}}
			>
				<SelectItem textValue="Q1" key="1" className="dark:text-foreground-500">
					Q1
				</SelectItem>
				<SelectItem textValue="Q2" key="2" className="dark:text-foreground-500">
					Q2
				</SelectItem>
				<SelectItem textValue="Q3" key="3" className="dark:text-foreground-500">
					Q3
				</SelectItem>
				<SelectItem textValue="Q4" key="4" className="dark:text-foreground-500">
					Q4
				</SelectItem>
			</Select>
		</div>
	)
}
