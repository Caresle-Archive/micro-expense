import { WalletEntity } from "../entities/wallet.entity"
import { axiosInstance } from "../lib/axios"
import { WalletMapper } from "../mappers/wallet.mapper"

const BASE_PATH = "/v1/wallets"

export default class WalletService {
	static async getWallets() {
		try {
			const response = await axiosInstance.get(`${BASE_PATH}`)
			const data = response.data.map((item: Record<string, any>) =>
				WalletMapper.toEntity(item)
			)
			return data
		} catch (error) {
			console.error(error)
			return []
		}
	}

	static async createWallet(data: WalletEntity) {
		try {
			const json = WalletMapper.toJson(data)
			await axiosInstance.post(`${BASE_PATH}`, json)
			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}

	static async updateWallet(data: WalletEntity) {
		try {
			const json = WalletMapper.toJson(data)
			await axiosInstance.put(`${BASE_PATH}/${data.id}`, json)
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
