import React from "react"

export default function ContainerExpensesView({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<div className="flex-1 flex flex-col gap-2 overflow-y-auto">
			<div className="bg-slate-200 rounded-lg p-2 flex-1 overflow-y-auto dark:bg-foreground-100">
				{children}
			</div>
		</div>
	)
}
