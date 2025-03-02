import { ExpenseEntity } from "../entities/expense.entity"
import { axiosInstance } from "../lib/axios"

const BASE_PATH = "/v1/expenses"

export default class ExpenseService {
	static async getExpenses() {
		try {
			const response = await axiosInstance.get(`${BASE_PATH}`)
			return response.data?.data ?? []
		} catch (error) {
			console.error(error)
			return []
		}
	}

	static async createExpense(data: ExpenseEntity) {
		try {
			await axiosInstance.post(`${BASE_PATH}`, { ...data, stamp: data.date })
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	static async updateExpense(data: ExpenseEntity) {
		try {
			await axiosInstance.put(`${BASE_PATH}/${data.id}`, {
				...data,
				stamp: data.date,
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
