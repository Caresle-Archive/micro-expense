import { useCallback, useMemo } from "react"
import ContainerExpensesView from "../../../components/shared/container-expenses-view"
import { ReportEntity } from "../../../entities/report.entity"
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
import { useQuery } from "@tanstack/react-query"
import ReportService from "../../../services/report.service"
import { QueryKeys } from "../../../constants/queryKeys"
import Icons from "../../../components/shared/icons"
import ReportModal from "./_modals/report-modal"

const ReportTableContent = ({ data }: { data: ReportEntity[] }) => {
	const renderCell = useCallback((item: ReportEntity, columnKey: React.Key) => {
		if (columnKey === "actions") {
			return (
				<TableCell className="flex items-center gap-2 w-full">
					<Tooltip
						content="Download"
						color="success"
						placement="bottom"
						delay={300}
					>
						<Button isIconOnly size="sm" color="success" variant="flat">
							<Icons.Misc.FileDownload className="size-4" />
						</Button>
					</Tooltip>
					<Tooltip
						content="Edit"
						color="secondary"
						placement="bottom"
						delay={300}
					>
						<Button isIconOnly size="sm" color="secondary" variant="flat">
							<Icons.Actions.Edit className="size-4" />
						</Button>
					</Tooltip>
					<Tooltip
						content="Delete"
						color="danger"
						placement="bottom"
						delay={300}
					>
						<Button isIconOnly size="sm" color="danger" variant="flat">
							<Icons.Actions.Delete className="size-4" />
						</Button>
					</Tooltip>
				</TableCell>
			)
		}

		return <TableCell>{item?.[columnKey as keyof ReportEntity]}</TableCell>
	}, [])

	return (
		<Table
			color="secondary"
			aria-label="Categories table"
			className="flex-1 flex flex-col overflow-y-auto rounded-lg shadow p-1 bg-white dark:bg-foreground-50"
			selectionMode="multiple"
		>
			<TableHeader>
				<TableColumn key={"name"}>Name</TableColumn>
				<TableColumn key={"description"}>Description</TableColumn>
				<TableColumn key={"actions"}>Actions</TableColumn>
			</TableHeader>
			<TableBody
				items={data}
				emptyContent={
					<div className="flex-1 h-full flex items-center justify-center overflow-y-auto">
						No reports found
					</div>
				}
				className="flex-1  overflow-y-auto flex flex-col w-full"
			>
				{e => (
					<TableRow key={e?.id}>
						{columnKey => renderCell(e, columnKey)}
					</TableRow>
				)}
			</TableBody>
		</Table>
	)
}

const Loader = () => {
	return (
		<div className="w-full h-full flex justify-center items-center transition-all animate-pulse text-slate-800 flex-col gap-1">
			<Icons.Misc.Refresh className="size-32 animate-spin" />
			Loading Report Data
		</div>
	)
}

export default function ReportTable() {
	const QReports = useQuery<ReportEntity[]>({
		queryKey: [QueryKeys.REPORT],
		queryFn: () => ReportService.getReport(),
	})

	const data = useMemo(() => QReports?.data ?? [], [QReports])

	return (
		<ContainerExpensesView>
			<ReportModal />
			{QReports?.isLoading && <Loader />}
			{!QReports?.isLoading && <ReportTableContent data={data} />}
		</ContainerExpensesView>
	)
}
