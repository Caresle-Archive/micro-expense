import React, { ReactNode, useCallback } from "react"
import { useExpenses } from "../../_hooks/expenses-provider"
import {
	Button,
	Table,
	TableBody,
	TableCell,
	TableColumn,
	TableHeader,
	TableRow,
	Tooltip,
} from "@heroui/react"
import { ExpenseEntity } from "../../../../entities/expense.entity"
import Icons from "../../../../components/shared/icons"
import { twMerge } from "tailwind-merge"
import { APP_CATEGORY_STYLES } from "../../../../constants/styles"
import { useExpenseDeleteStore } from "../../_states/expense-delete.state"
import { useExpenseStore } from "../../_states/expense.state"
import moment from "moment"

export default function ExpenseTable() {
	const { filteredExpenses } = useExpenses()
	const { update: updateEdit } = useExpenseStore(state => state)
	const { update: updateDelete } = useExpenseDeleteStore(state => state)

	const renderCell = useCallback(
		(item: ExpenseEntity, columnKey: React.Key) => {
			if (columnKey === "actions") {
				return (
					<TableCell className="flex items-center gap-2 w-full">
						<Tooltip
							content="Edit"
							color="secondary"
							placement="bottom"
							delay={300}
						>
							<Button
								isIconOnly
								size="sm"
								color="secondary"
								variant="flat"
								onPress={() => updateEdit({ item, show: true, isEdit: true })}
							>
								<Icons.Actions.Edit className="size-4" />
							</Button>
						</Tooltip>
						<Tooltip
							content="Delete"
							color="danger"
							placement="bottom"
							delay={300}
						>
							<Button
								isIconOnly
								size="sm"
								color="danger"
								variant="flat"
								onPress={() => updateDelete({ item, show: true })}
							>
								<Icons.Actions.Delete className="size-4" />
							</Button>
						</Tooltip>
					</TableCell>
				)
			}

			if (columnKey === "amount") {
				return (
					<TableCell className="font-semibold">
						$ {item?.amount?.toFixed(2)}
					</TableCell>
				)
			}

			if (columnKey === "category") {
				const IconSelected =
					Icons.CategoryIcons[
						item?.category?.icon as keyof typeof Icons.CategoryIcons
					]

				return (
					<TableCell className="flex items-center gap-2">
						<div
							className={twMerge(
								"border rounded-lg p-2 w-fit flex items-center justify-center cursor-pointer gap-2",
								item.category?.color === APP_CATEGORY_STYLES.EMERALD &&
									"bg-emerald-100 border-emerald-400 text-emerald-500 font-semibold dark:bg-emerald-500/10",
								item.category?.color === APP_CATEGORY_STYLES.AMBER &&
									"bg-amber-100 border-amber-400 text-amber-500 font-semibold dark:bg-amber-500/10",
								item.category?.color === APP_CATEGORY_STYLES.PINK &&
									"bg-pink-100 border-pink-400 text-pink-500 font-semibold dark:bg-pink-500/10",
								item.category?.color === APP_CATEGORY_STYLES.SLATE &&
									"bg-slate-100 border-slate-400 text-slate-500 font-semibold dark:bg-slate-500/10",
								item.category?.color === APP_CATEGORY_STYLES.INDIGO &&
									"bg-indigo-100 border-indigo-400 text-indigo-500 font-semibold dark:bg-indigo-500/10",
								item.category?.color === APP_CATEGORY_STYLES.EMERALD &&
									"bg-emerald-100 border-emerald-500 text-emerald-500 font-semibold dark:bg-emerald-500/10",
								item.category?.color === APP_CATEGORY_STYLES.TEAL &&
									"bg-teal-100 border-teal-500 text-teal-500 font-semibold dark:bg-teal-500/10"
							)}
						>
							<IconSelected />
							{item?.category?.name}
						</div>
					</TableCell>
				)
			}

			if (columnKey === "date") {
				const date = moment.utc(item.date).format("MMM DD, YYYY")
				return <TableCell>{date}</TableCell>
			}

			return (
				<TableCell>
					{item?.[columnKey as keyof ExpenseEntity] as ReactNode}
				</TableCell>
			)
		},
		[updateDelete, updateEdit]
	)

	return (
		<div>
			<Table
				color="secondary"
				aria-label="Categories table"
				className="flex-1 flex flex-col overflow-y-auto rounded-lg shadow p-1"
				selectionMode="multiple"
			>
				<TableHeader>
					<TableColumn key={"description"}>Description</TableColumn>
					<TableColumn key={"category"}>Category</TableColumn>
					<TableColumn key={"amount"}>Amount</TableColumn>
					<TableColumn key={"date"}>Date</TableColumn>
					<TableColumn key={"actions"}>Actions</TableColumn>
				</TableHeader>
				<TableBody
					items={filteredExpenses}
					emptyContent={
						<div className="flex-1 h-full flex items-center justify-center overflow-y-auto">
							No expenses found
						</div>
					}
					className="flex-1 overflow-y-auto flex flex-col"
				>
					{e => (
						<TableRow key={e?.id}>
							{columnKey => renderCell(e, columnKey)}
						</TableRow>
					)}
				</TableBody>
			</Table>
		</div>
	)
}
