import Icons from "./icons"
import { Button, Tooltip } from "@heroui/react"
import useTheme from "../../hook/useTheme"
import NavbarItem from "./navbar/navbar-item"
import { routes } from "../../constants/routes"
import { useLocation } from "react-router"
import { twMerge } from "tailwind-merge"
import { useNavbar } from "../../hook/use-navbar"

const LogoutButton = ({ isOpen = false }: { isOpen?: boolean }) => {
	return (
		<Tooltip content="Logout" delay={100} placement="right" isDisabled={isOpen}>
			<div
				className={twMerge(
					`border flex items-center justify-center gap-2 rounded-lg p-2 size-8 border-red-500 text-red-500
					transition-all cursor-pointer hover:bg-red-500 hover:text-white
				`,
					isOpen && "w-full justify-start"
				)}
			>
				<Icons.Actions.Logout className="size-5" />
				{isOpen && <span className="text-sm">Logout</span>}
			</div>
		</Tooltip>
	)
}

const ThemeSwitcher = ({ isOpen = false }: { isOpen?: boolean }) => {
	const theme = useTheme()

	return (
		<Button
			isIconOnly={!isOpen}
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
			{isOpen && (
				<span className="text-sm">
					{theme.theme === "dark" ? "Light Theme" : "Dark Theme"}
				</span>
			)}
		</Button>
	)
}

export default function Navbar() {
	const location = useLocation()
	const { isOpen, toggleNavbar } = useNavbar()

	return (
		<div
			className={twMerge(
				`hidden md:flex bg-white rounded-lg p-2 shadow w-11 flex-col gap-2 justify-between dark:bg-foreground-50`,
				isOpen && "w-40"
			)}
		>
			<div className="flex flex-col gap-2">
				<Button
					isIconOnly={!isOpen}
					size="sm"
					variant="light"
					onPress={toggleNavbar}
				>
					{isOpen ? <Icons.Actions.FirstPage /> : <Icons.Actions.LastPage />}
					{isOpen && <span className="text-sm">Micro Expense</span>}
				</Button>
				{routes.map(route => (
					<NavbarItem
						key={route.path}
						isOpen={isOpen}
						isCurrentPath={location.pathname === route.path}
						route={route.path}
						icon={route.icon}
						name={route.name}
					/>
				))}
			</div>
			<div className="flex flex-col gap-2">
				<ThemeSwitcher isOpen={isOpen} />
				<LogoutButton isOpen={isOpen} />
			</div>
		</div>
	)
}
