import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { BrowserRouter, Route, Routes } from "react-router"
import HomePage from "./app/page"
import CategoryPage from "./app/category/page"
import ExpensePage from "./app/expense/page"

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/categories" element={<CategoryPage />} />
				<Route path="/expenses" element={<ExpensePage />} />
			</Routes>
		</BrowserRouter>
	</StrictMode>
)
