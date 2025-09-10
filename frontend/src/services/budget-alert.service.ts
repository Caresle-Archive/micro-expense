import { AxiosError } from "axios"
import { UnauthorizedError } from "../errors/unauthorized.error"
import { axiosInstance } from "../lib/axios"
import { BudgetAlertEntity } from "../entities/budget-alert.entity"

const BASE_PATH = "/v1/budget_alert"

export default class BudgetAlertService {
	static async getBudgetsAlert(): Promise<
		BudgetAlertEntity[] | Error | UnauthorizedError
	> {
		try {
			const response = await axiosInstance.get(`${BASE_PATH}`)
			return response.data
		} catch (error) {
			console.error(error)
			if (error instanceof AxiosError) {
				if (error.response?.status === 401) {
					return new UnauthorizedError()
				}
			}
			return []
		}
	}

	static async createBudgetAlert(data: BudgetAlertEntity) {
		try {
			await axiosInstance.post(`${BASE_PATH}`, data)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	static async updateBudgetAlert(data: BudgetAlertEntity) {
		try {
			await axiosInstance.put(`${BASE_PATH}/${data.id}`, data)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	static async deleteBudgetAlert(id: number) {
		try {
			await axiosInstance.delete(`${BASE_PATH}/${id}`)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}
}
