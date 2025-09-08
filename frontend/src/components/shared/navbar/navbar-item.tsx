import React from "react"
import { Link } from "react-router"
import { Tooltip } from "@heroui/react"
import { twMerge } from "tailwind-merge"

interface NavbarItemProps {
	route: string
	icon: React.ReactNode
	name: string
	isCurrentPath?: boolean
	isOpen: boolean
}

export default function NavbarItem({
	route,
	icon,
	name,
	isCurrentPath = false,
	isOpen,
}: NavbarItemProps) {
	return (
		<Tooltip
			content={name}
			isDisabled={isOpen}
			delay={100}
			placement="right"
			className="dark:text-foreground-500"
		>
			<div
				className={twMerge(
					`border flex items-center justify-center gap-2 rounded-lg p-2 size-8 border-slate-500 dark:border-foreground-200
						transition-all cursor-pointer hover:bg-black hover:text-white
					`,
					isCurrentPath && "bg-black text-white hover:bg-black/80",
					isOpen && "w-full justify-start"
				)}
			>
				<Link to={route} className="flex items-center gap-2">
					{icon}
					{isOpen && <span className="text-sm">{name}</span>}
				</Link>
			</div>
		</Tooltip>
	)
}
