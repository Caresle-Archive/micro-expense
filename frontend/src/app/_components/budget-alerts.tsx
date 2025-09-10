import { Button } from "@heroui/react"
import Icons from "../../components/shared/icons"
import BudgetAlertItem from "./_budget-alert/budget-alert-item"
import { useBudgetAlertStore } from "../_state/budget-alert.state"
import { useQuery } from "@tanstack/react-query"
import { QueryKeys } from "../../constants/queryKeys"
import BudgetAlertService from "../../services/budget-alert.service"
import { useMemo } from "react"
import { BudgetAlertEntity } from "../../entities/budget-alert.entity"
import { toast } from "sonner"
import NoBudgetsAlertFound from "./_budget-alert/no-budgets-alert-found"

export default function BudgetAlerts() {
	const { update } = useBudgetAlertStore.getState()
	const QBudgetAlerts = useQuery<BudgetAlertEntity[]>({
		queryKey: [QueryKeys.BUDGET_ALERTS],
		queryFn: async () => {
			const res = await BudgetAlertService.getBudgetsAlert()
			if (res instanceof Error) {
				toast.error("Error getting budget alerts")
				return []
			}
			return res
		},
	})

	const isLoading = QBudgetAlerts.isLoading
	const budgets = useMemo(() => QBudgetAlerts.data || [], [QBudgetAlerts.data])

	const onPressAdd = () => {
		update({ show: true })
	}

	return (
		<div className="bg-white rounded-lg shadow p-2 dark:bg-foreground-50 flex-1 flex flex-col gap-2">
			<div className="flex items-center justify-between">
				<h2 className="font-semibold">Budget Alerts</h2>
				<Button
					startContent={<Icons.Actions.Add />}
					color="secondary"
					variant="flat"
					onPress={onPressAdd}
				>
					Add Alert
				</Button>
			</div>
			<div className="bg-slate-200 flex-1 rounded-lg p-2 dark:bg-foreground-50 flex flex-col overflow-y-auto">
				{!isLoading && budgets.length === 0 && <NoBudgetsAlertFound />}
				{!isLoading && budgets.length > 0 && (
					<div className="flex flex-1 flex-col gap-2 overflow-y-auto">
						{budgets.map(budget => (
							<BudgetAlertItem key={budget.id} budget={budget} />
						))}
					</div>
				)}
			</div>
		</div>
	)
}
