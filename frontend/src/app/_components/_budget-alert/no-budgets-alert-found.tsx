import Icons from "../../../components/shared/icons"

export default function NoBudgetsAlertFound() {
	return (
		<div className="flex-1 flex flex-col gap-2 items-center justify-center text-slate-500">
			<Icons.Misc.Info className="size-12" />
			No budget alerts available.
		</div>
	)
}
