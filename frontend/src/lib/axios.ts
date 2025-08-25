import axios, { AxiosError } from "axios"

const instance = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
	headers: {
		"Content-Type": "application/json",
	},
})

instance.defaults.withCredentials = true
instance.defaults.withXSRFToken = true

instance.interceptors.response.use(
	value => {
		if (value.status === 401) {
			window.location.href = "/login"
		}
		return value
	},
	error => {
		if (error instanceof AxiosError) {
			if (error.response?.status === 401) {
				console.error(error)
				window.location.href = "/login"
			}
		}

		return Promise.reject(error)
	}
)
export const axiosInstance = instance
