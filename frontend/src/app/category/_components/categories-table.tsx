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

export default function CategoriesTable() {
	const { update } = useCateogryStore(state => state)
	const { update: updateDelete } = useCateogryDeleteStore(state => state)
	return (
		<div className="flex-1 flex flex-col overflow-y-auto p-4">
			<Table
				removeWrapper
				aria-label="Categories table"
				className="flex-1 flex flex-col overflow-y-auto rounded-lg shadow p-1"
			>
				<TableHeader>
					<TableColumn>Icon</TableColumn>
					<TableColumn>Name</TableColumn>
					<TableColumn>Description</TableColumn>
					<TableColumn>Actions</TableColumn>
				</TableHeader>
				<TableBody
					emptyContent={
						<div className="flex-1 h-full flex items-center justify-center overflow-y-auto">
							No categories found
						</div>
					}
					className="flex-1 bg-emerald-300 overflow-y-auto flex flex-col"
				>
					<TableRow>
						<TableCell className="w-fit">
							<div className="border rounded-lg p-2 flex items-center justify-center">
								<Icons.Actions.Add className="size-4" />
							</div>
						</TableCell>
						<TableCell className="w-1/3">Name</TableCell>
						<TableCell className="w-full">Description</TableCell>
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
									onPress={() => update({ show: true })}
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
									onPress={() => updateDelete({ show: true })}
								>
									<Icons.Actions.Delete className="size-4" />
								</Button>
							</Tooltip>
						</TableCell>
					</TableRow>
				</TableBody>
			</Table>
		</div>
	)
}
