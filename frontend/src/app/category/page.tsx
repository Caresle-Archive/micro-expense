import MainLayout from "../../components/layouts/main-layout"
import CategoryDeleteModal from "./_components/_modals/category-delete-modal"
import CategoryModal from "./_components/_modals/category-modal"
import CategoriesActions from "./_components/categories-actions"
import CategoriesTable from "./_components/categories-table"

const Header = () => {
	return (
		<div className="bg-white rounded-lg shadow p-2 dark:bg-foreground-50">
			<h1 className="text-lg font-semibold">Category</h1>
		</div>
	)
}

export default function CategoryPage() {
	return (
		<MainLayout className="flex flex-col gap-2 overflow-y-auto">
			{/* Modals */}
			<CategoryModal />
			<CategoryDeleteModal />
			{/* Content */}
			<Header />
			<div className="bg-white flex-1 rounded-lg shadow p-2 flex flex-col gap-2 overflow-y-auto dark:bg-foreground-100 dark:text-foreground-500">
				<CategoriesActions />
				<CategoriesTable />
			</div>
		</MainLayout>
	)
}
