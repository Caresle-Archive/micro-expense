import { create } from "zustand"
import { ReportEntity } from "../../../entities/report.entity"

interface ReportState {
	item: ReportEntity
	show: boolean
	isEdit: boolean
	update: (state: Partial<ReportState>) => void
}

export const useReportStore = create<ReportState>(set => ({
	item: {} as ReportEntity,
	show: false,
	isEdit: false,
	update: state => set({ ...state }),
}))
