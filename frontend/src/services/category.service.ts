import { AxiosError } from "axios"
import { CategoryEntity } from "../entities/category.entity"
import { UnauthorizedError } from "../errors/unauthorized.error"
import { axiosInstance } from "../lib/axios"

const BASE_PATH = "/v1/categories"

export default class CategoryService {
	static async getCategories(): Promise<
		CategoryEntity[] | Error | UnauthorizedError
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

	static async createCategory(data: CategoryEntity) {
		try {
			await axiosInstance.post(`${BASE_PATH}`, data)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	static async updateCategory(data: CategoryEntity) {
		try {
			await axiosInstance.put(`${BASE_PATH}/${data.id}`, data)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	static async deleteCategory(id: number) {
		try {
			await axiosInstance.delete(`${BASE_PATH}/${id}`)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}
}
