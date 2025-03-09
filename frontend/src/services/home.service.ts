import { HomeEntity } from "../entities/home.entity"
import { axiosInstance } from "../lib/axios"

const BASE_PATH = "/v1/home"

export default class HomeService {
	static async getHome(): Promise<HomeEntity> {
		try {
			const response = await axiosInstance.get(`${BASE_PATH}`)
			return response.data as HomeEntity
		} catch (error) {
			console.error(error)
			return {} as HomeEntity
		}
	}
}
