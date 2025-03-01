import { create } from "zustand"
import { CategoryEntity } from "../../../entities/category.entity"

interface CategoryDeleteState {
	item: CategoryEntity
	show: boolean
	update: (state: Partial<CategoryDeleteState>) => void
}

export const useCateogryDeleteStore = create<CategoryDeleteState>(set => ({
	item: {} as CategoryEntity,
	show: false,
	update: state => set({ ...state }),
}))
