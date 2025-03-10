import React from "react"
import Navbar from "../shared/navbar"
import { twMerge } from "tailwind-merge"

export default function MainLayout({
	children,
	className,
}: {
	children: React.ReactNode
	className?: string
}) {
	return (
		<div className="h-screen w-full bg-slate-200 p-2 flex gap-2 overflow-y-auto dark:bg-background dark:text-foreground-500">
			<Navbar />
			<div className={twMerge("w-full h-full", className)}>{children}</div>
		</div>
	)
}
