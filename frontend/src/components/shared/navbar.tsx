import { Link } from "react-router"
import Icons from "./icons"
import { Button, Tooltip } from "@heroui/react"
import useTheme from "../../hook/useTheme"

export default function Navbar() {
	const theme = useTheme()
	return (
		<div
			className="hidden md:flex bg-white rounded-lg p-2 shadow w-11 flex-col gap-2 justify-between
			dark:bg-foreground-50
		"
		>
			<div className="flex flex-col gap-2">
				<Tooltip
					content="Home"
					delay={100}
					placement="right"
					className="dark:text-foreground-500"
				>
					<div className="size-8 bg-black rounded-lg text-white flex items-center justify-center">
						<Link to="/">
							<Icons.Navbar.Home />
						</Link>
					</div>
				</Tooltip>

				<Tooltip
					content="Categories"
					delay={100}
					placement="right"
					className="dark:text-foreground-500"
				>
					<div className="border flex items-center justify-center gap-2 rounded-lg p-2 size-8 border-slate-500 dark:border-foreground-200">
						<Link to="/categories">
							<Icons.Actions.Add />
						</Link>
					</div>
				</Tooltip>
				<Tooltip
					content="Expenses"
					delay={100}
					placement="right"
					className="dark:text-foreground-500"
				>
					<div className="border flex items-center justify-center gap-2 rounded-lg p-2 size-8 border-slate-500 dark:border-foreground-200">
						<Link to="/expenses">
							<Icons.Navbar.Expenses />
						</Link>
					</div>
				</Tooltip>
			</div>
			<div className="flex flex-col gap-2">
				<Button
					isIconOnly
					size="sm"
					onPress={() => theme.toggleTheme()}
					variant="flat"
					color="primary"
				>
					{theme.theme === "dark" ? (
						<Icons.Actions.LightTheme className="size-5" />
					) : (
						<Icons.Actions.DarkTheme className="size-5" />
					)}
				</Button>
				<Tooltip content="Logout" delay={100} placement="right">
					<div
						className="border flex items-center justify-center gap-2 rounded-lg p-2 size-8 border-slate-500
					transition-all cursor-pointer hover:bg-black hover:text-white
				"
					>
						<Icons.Actions.Logout className="size-5" />
					</div>
				</Tooltip>
			</div>
		</div>
	)
}
