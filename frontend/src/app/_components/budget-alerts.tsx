import Icons from "../../components/shared/icons"

export default function BudgetAlerts() {
	return (
		<div className="bg-white rounded-lg shadow p-2 dark:bg-foreground-50 flex-1 flex flex-col gap-2">
			<h2 className="font-semibold">Budget Alerts</h2>
			<div className="bg-slate-200 flex-1 rounded-lg p-2 dark:bg-foreground-50 flex">
				<div className="flex-1 flex flex-col gap-2 items-center justify-center text-slate-500">
					<Icons.Misc.Info className="size-12" />
					No budget alerts available.
				</div>
			</div>
		</div>
	)
}
