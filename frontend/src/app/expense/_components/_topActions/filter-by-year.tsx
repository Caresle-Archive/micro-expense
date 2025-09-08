import { Select, SelectItem } from "@heroui/react"

export default function FilterByYear() {
	return (
		<div className="w-1/4">
			<Select aria-label="Year" placeholder="Year">
				<SelectItem
					textValue="2025"
					key="1"
					className="dark:text-foreground-500"
				>
					2025
				</SelectItem>
				<SelectItem
					textValue="2024"
					key="2"
					className="dark:text-foreground-500"
				>
					2024
				</SelectItem>
				<SelectItem
					textValue="2023"
					key="3"
					className="dark:text-foreground-500"
				>
					2023
				</SelectItem>
				<SelectItem
					textValue="2022"
					key="4"
					className="dark:text-foreground-500"
				>
					2022
				</SelectItem>
			</Select>
		</div>
	)
}
