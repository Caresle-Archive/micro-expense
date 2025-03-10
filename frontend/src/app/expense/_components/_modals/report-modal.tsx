import {
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ReportEntity } from "../../../../entities/report.entity"
import ReportService from "../../../../services/report.service"
import { useReportStore } from "../../_states/report.state"
import { QueryKeys } from "../../../../constants/queryKeys"

export default function ReportModal() {
	const { show, update, item, isEdit } = useReportStore(state => state)
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (body: ReportEntity) => {
			if (isEdit) return ReportService.updateReport(body)
			return ReportService.createReport(body)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [QueryKeys.REPORT],
			})
			update({ show: false, item: {} as ReportEntity })
		},
	})

	const onSubmit = () => {
		if (!isEdit) item.id = 0

		mut.mutate(item)
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="dark:text-foreground-500">Report</ModalHeader>
				<ModalBody>
					<Input
						placeholder="Name"
						label="Name"
						value={item?.name}
						onChange={e => update({ item: { ...item, name: e.target.value } })}
					/>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						Cancel
					</Button>
					<Button
						variant="solid"
						color="primary"
						disabled={mut.isPending}
						onPress={onSubmit}
					>
						Confirm
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
