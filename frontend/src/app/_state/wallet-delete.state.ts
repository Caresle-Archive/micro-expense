import { create } from "zustand"
import { WalletEntity } from "../../entities/wallet.entity"

type State = {
	item: WalletEntity
	show: boolean
}

type Actions = {
	update: (state: Partial<WalletDeleteState>) => void
	closeModal: () => void
}

type WalletDeleteState = State & Actions

const initialState: State = {
	item: {} as WalletEntity,
	show: false,
}

export const useWalletDeleteStore = create<WalletDeleteState>(set => ({
	...initialState,
	update: state => set({ ...state }),
	closeModal: () => set({ show: false }),
}))
