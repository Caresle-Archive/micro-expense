import { Button } from "@heroui/react"
import Icons from "../../components/shared/icons"
import BudgetAlertItem from "./_budget-alert/budget-alert-item"

export default function BudgetAlerts() {
	return (
		<div className="bg-white rounded-lg shadow p-2 dark:bg-foreground-50 flex-1 flex flex-col gap-2">
			<div className="flex items-center justify-between">
				<h2 className="font-semibold">Budget Alerts</h2>
				<Button
					startContent={<Icons.Actions.Add />}
					color="secondary"
					variant="flat"
				>
					Add Alert
				</Button>
			</div>
			<div className="bg-slate-200 flex-1 rounded-lg p-2 dark:bg-foreground-50 flex flex-col overflow-y-auto">
				<div className="flex flex-1 flex-col gap-2 overflow-y-auto">
					<BudgetAlertItem />
					<BudgetAlertItem />
					<BudgetAlertItem />
					<BudgetAlertItem />
					<BudgetAlertItem />
				</div>
			</div>
		</div>
	)
}
