import { axiosInstance } from "../lib/axios"

export default class LoginService {
	static async login(email: string, password: string) {
		try {
			await axiosInstance.get("/sanctum/csrf-cookie", {
				baseURL: import.meta.env.VITE_API_HOST,
				headers: {
					Accept: "application/json",
					"Content-Type": "application/json",
					"Access-Control-Allow-Origin": "*",
				},
				withCredentials: true,
				withXSRFToken: true,
			})

			await axiosInstance.post("/v1/login", {
				email,
				password,
			})

			return true
		} catch (error) {
			console.error(error)
			return false
		}
	}
}
