import { ReportEntity } from "../entities/report.entity"
import { axiosInstance } from "../lib/axios"

const BASE_PATH = "/v1/report"

export default class ReportService {
	static async getReport() {
		try {
			const response = await axiosInstance.get(`${BASE_PATH}`)
			return response.data ?? []
		} catch (error) {
			console.error(error)
			return []
		}
	}

	static async createReport(data: ReportEntity) {
		try {
			await axiosInstance.post(`${BASE_PATH}`, data)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	static async updateReport(data: ReportEntity) {
		try {
			await axiosInstance.put(`${BASE_PATH}/${data.id}`, data)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	static async deleteReport(id: number) {
		try {
			await axiosInstance.delete(`${BASE_PATH}/${id}`)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}
}
