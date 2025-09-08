import { create } from "zustand"
import { WalletEntity } from "../../entities/wallet.entity"

type State = {
	item: WalletEntity
	show: boolean
	isEdit: boolean
	errors: Partial<Record<keyof Omit<WalletEntity, "id">, string[]>>
}

type Actions = {
	update: (state: Partial<WalletState>) => void
	closeModal: () => void
}

type WalletState = State & Actions

const initialState: State = {
	item: {} as WalletEntity,
	show: false,
	isEdit: false,
	errors: {},
}

export const useWalletStore = create<WalletState>(set => ({
	...initialState,
	update: state => set({ ...state }),
	closeModal: () => set({ show: false, isEdit: false }),
}))
