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
import Icons from "../../../components/shared/icons"
import { useCateogryStore } from "../_states/category.state"
import { useCateogryDeleteStore } from "../_states/category-delete.state"
import { useQuery } from "@tanstack/react-query"
import { QueryKeys } from "../../../constants/queryKeys"
import CategoryService from "../../../services/category.service"
import { useCallback, useMemo } from "react"
import { CategoryEntity } from "../../../entities/category.entity"
import { toast } from "sonner"
import { UnauthorizedError } from "../../../errors/unauthorized.error"

export default function CategoriesTable() {
	const { update } = useCateogryStore(state => state)
	const { update: updateDelete } = useCateogryDeleteStore(state => state)

	const QCategories = useQuery<CategoryEntity[]>({
		queryKey: [QueryKeys.CATEGORIES],
		queryFn: async () => {
			const response = await CategoryService.getCategories()
			if (response instanceof UnauthorizedError) {
				toast.error("Unauthorized")
				window.location.href = "/"
				return []
			}
			if (response instanceof Error) {
				toast.error("Error fetching categories")
				return []
			}
			return response
		},
	})

	const data = useMemo(() => QCategories?.data ?? [], [QCategories])

	const renderCell = useCallback(
		(item: CategoryEntity, columnKey: React.Key) => {
			if (columnKey === "icon") {
				const IconRow = ({ className = "" }) => {
					if (!(item?.icon in Icons.CategoryIcons)) {
						return <></>
					}

					const IconSelected =
						Icons.CategoryIcons[item?.icon as keyof Icons.CategoryIcons]

					return IconSelected?.({
						className,
					})
				}

				return (
					<TableCell className="flex items-center">
						<IconRow />
					</TableCell>
				)
			}

			if (columnKey === "actions") {
				return (
					<TableCell className="flex items-center gap-2 w-fit">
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
								onPress={() => update({ show: true, item, isEdit: true })}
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
								onPress={() => updateDelete({ show: true, item })}
							>
								<Icons.Actions.Delete className="size-4" />
							</Button>
						</Tooltip>
					</TableCell>
				)
			}
			return <TableCell>{item?.[columnKey as keyof CategoryEntity]}</TableCell>
		},
		[update, updateDelete]
	)

	if (QCategories?.isLoading) {
		return (
			<div className="flex-1 flex flex-col overflow-y-auto">
				<div
					className="flex-1 flex justify-center items-center flex-col text-foreground-500 dark:bg-foreground-50 bg-foreground-100 transition-all rounded-lg
					animate-pulse
				"
				>
					Loading...
				</div>
			</div>
		)
	}

	return (
		<div className="flex-1 flex flex-col overflow-y-auto">
			<Table
				aria-label="Categories table"
				className="flex-1 flex flex-col overflow-y-auto rounded-lg shadow p-1"
			>
				<TableHeader>
					<TableColumn key={"icon"}>Icon</TableColumn>
					<TableColumn key={"name"}>Name</TableColumn>
					<TableColumn key={"description"}>Description</TableColumn>
					<TableColumn key={"actions"}>Actions</TableColumn>
				</TableHeader>
				<TableBody
					items={data}
					emptyContent={
						<div className="flex-1 h-full flex items-center justify-center overflow-y-auto">
							No categories found
						</div>
					}
					className="flex-1 overflow-y-auto flex flex-col"
				>
					{e => (
						<TableRow key={e?.id + "test"}>
							{columnKey => renderCell(e, columnKey)}
						</TableRow>
					)}
				</TableBody>
			</Table>
		</div>
	)
}
