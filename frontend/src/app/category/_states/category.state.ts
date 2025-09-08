import { create } from "zustand"
import { CategoryEntity } from "../../../entities/category.entity"

type State = {
	item: CategoryEntity
	show: boolean
	isEdit: boolean
	errors: Partial<Record<keyof Omit<CategoryEntity, "id">, string[]>>
}

type Actions = {
	update: (state: Partial<CategoryState>) => void
	closeModal: () => void
}

type CategoryState = State & Actions

const initialState: State = {
	item: {} as CategoryEntity,
	show: false,
	isEdit: false,
	errors: {},
}

export const useCateogryStore = create<CategoryState>(set => ({
	...initialState,
	update: state => set({ ...state }),
	closeModal: () => set({ show: false, isEdit: false }),
}))
