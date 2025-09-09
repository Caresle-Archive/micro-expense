import Icons from "../../components/shared/icons"
import { useHome } from "../_hooks/useHome"

export default function CategoriesBreakdown() {
	const { homeData } = useHome()

	const isValid =
		homeData.category_breakdown && homeData.category_breakdown.length > 0

	return (
		<div className="bg-white rounded-lg shadow p-2 dark:bg-foreground-50 flex flex-col gap-2">
			<h2 className="font-semibold">Categories Breakdown</h2>
			<div className="bg-slate-200 flex-1 rounded-lg p-2 dark:bg-foreground-50 flex">
				{isValid ? (
					<div>chart</div>
				) : (
					<div className="flex-1 flex flex-col gap-2 items-center justify-center text-slate-500">
						<Icons.Misc.Info className="size-12" />
						No category breakdown available.
					</div>
				)}
			</div>
		</div>
	)
}
