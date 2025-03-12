import { useState } from "react"

export default function useTheme() {
	const [theme, setTheme] = useState("light")

	const toggleTheme = () => {
		if (theme === "dark") {
			document.body.classList.remove("dark")
			setTheme("light")
			return
		}

		document.body.classList.add("dark")
		setTheme("dark")
	}

	return {
		toggleTheme,
		theme,
	}
}
