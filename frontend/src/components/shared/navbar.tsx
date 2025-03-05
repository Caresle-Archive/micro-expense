import { Link } from "react-router"
import Icons from "./icons"

export default function Navbar() {
	return (
		<div className="hidden md:flex bg-white rounded-lg p-2 shadow w-11 flex-col gap-2">
			<div className="size-8 bg-black rounded-lg text-white flex items-center justify-center">
				M
			</div>

			<div className="border flex items-center justify-center gap-2 rounded-lg p-2 size-8 border-slate-500">
				<Link to="/categories">
					<Icons.Actions.Add />
				</Link>
			</div>
			<div className="border flex items-center justify-center gap-2 rounded-lg p-2 size-8 border-slate-500">
				<Link to="/expenses">
					<Icons.Navbar.Expenses />
				</Link>
			</div>
		</div>
	)
}
