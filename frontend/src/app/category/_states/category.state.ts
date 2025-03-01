import { create } from "zustand"
import { CategoryEntity } from "../../../entities/category.entity"

interface CategoryState {
	item: CategoryEntity
	show: boolean
	isEdit: boolean
	update: (state: Partial<CategoryState>) => void
}

export const useCateogryStore = create<CategoryState>(set => ({
	item: {} as CategoryEntity,
	show: false,
	isEdit: false,
	update: state => set({ ...state }),
}))
