import { ExpenseEntity } from "../entities/expense.entity"
import { fileToBase64 } from "../helpers/convert"
import { axiosInstance } from "../lib/axios"
import { ExpenseMapper } from "../mappers/expense.mapper"

const BASE_PATH = "/v1/expenses"

export default class ExpenseService {
	static async getExpenses() {
		try {
			const response = await axiosInstance.get(`${BASE_PATH}`)
			const expenses = response.data.map((item: Record<string, any>) =>
				ExpenseMapper.toEntity(item)
			)
			return expenses as ExpenseEntity[]
		} catch (error) {
			console.error(error)
			return []
		}
	}

	static async createExpense(data: ExpenseEntity) {
		try {
			const fileValue = data.meta?.file
			let file = undefined
			if (fileValue) {
				file = await fileToBase64(fileValue)
			}

			const body = ExpenseMapper.toJson(data)
			await axiosInstance.post(`${BASE_PATH}`, {
				...body,
				file,
			})
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	static async updateExpense(data: ExpenseEntity) {
		try {
			const fileValue = data.meta?.file

			let file = undefined
			if (fileValue) {
				file = await fileToBase64(fileValue)
			}

			const body = ExpenseMapper.toJson(data)
			await axiosInstance.put(`${BASE_PATH}/${body.id}`, {
				...body,
				file,
			})
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	static async deleteExpense(id: number) {
		try {
			await axiosInstance.delete(`${BASE_PATH}/${id}`)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}
}
