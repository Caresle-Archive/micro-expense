import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { BrowserRouter, Route, Routes } from "react-router"
import HomePage from "./app/page"
import CategoryPage from "./app/category/page"
import ExpensePage from "./app/expense/page"
import Providers from "./providers/providers"
import LoginPage from "./app/login/page"

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<Providers>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/login" element={<LoginPage />} />
					<Route path="/categories" element={<CategoryPage />} />
					<Route path="/expenses" element={<ExpensePage />} />
				</Routes>
			</BrowserRouter>
		</Providers>
	</StrictMode>
)
