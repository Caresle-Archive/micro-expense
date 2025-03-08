import { WalletEntity } from "../entities/wallet.entity"
import { axiosInstance } from "../lib/axios"

const BASE_PATH = "/v1/wallets"

export default class WalletService {
	static async getWallets() {
		try {
			const response = await axiosInstance.get(`${BASE_PATH}`)
			return response.data
		} catch (error) {
			console.error(error)
			return []
		}
	}

	static async createWallet(data: WalletEntity) {
		try {
			await axiosInstance.post(`${BASE_PATH}`, data)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	static async updateWallet(data: WalletEntity) {
		try {
			await axiosInstance.put(`${BASE_PATH}/${data.id}`, data)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	static async deleteWallet(id: number) {
		try {
			await axiosInstance.delete(`${BASE_PATH}/${id}`)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}
}
