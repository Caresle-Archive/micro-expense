import Icons from "../../components/shared/icons"
import { useHome } from "../_hooks/useHome"
import {
	Bar,
	BarChart,
	CartesianGrid,
	Legend,
	Rectangle,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts"

const CategoriesChart = () => {
	const { homeData } = useHome()
	const categoryBreakdown = homeData.category_breakdown || []

	return (
		<ResponsiveContainer width="100%" height="100%">
			<BarChart
				width={500}
				height={300}
				data={categoryBreakdown}
				margin={{
					top: 5,
					right: 30,
					left: 20,
					bottom: 5,
				}}
			>
				<CartesianGrid strokeDasharray="3 3" />
				<XAxis dataKey="name" />
				<YAxis />
				<Tooltip />
				<Legend />
				<Bar
					dataKey="total"
					fill="#8884d8"
					activeBar={<Rectangle fill="pink" stroke="blue" />}
				/>
			</BarChart>
		</ResponsiveContainer>
	)
}

export default function CategoriesBreakdown() {
	const { homeData } = useHome()

	const isValid =
		homeData.category_breakdown && homeData.category_breakdown.length > 0

	return (
		<div className="bg-white rounded-lg shadow p-2 dark:bg-foreground-50 flex flex-col gap-2">
			<h2 className="font-semibold">Categories Breakdown</h2>
			<div className="flex-1 rounded-lg p-2 dark:bg-foreground-50 flex">
				{isValid ? (
					<CategoriesChart />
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
