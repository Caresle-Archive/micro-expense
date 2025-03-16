import axios from "axios"

const instance = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
	headers: {
		"Content-Type": "application/json",
	},
})

instance.defaults.withCredentials = true
instance.defaults.withXSRFToken = true

export const axiosInstance = instance
