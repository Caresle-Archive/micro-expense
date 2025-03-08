import { create } from "zustand"
import { WalletEntity } from "../../entities/wallet.entity"

interface WalletState {
	item: WalletEntity
	show: boolean
	isEdit: boolean
	update: (state: Partial<WalletState>) => void
}

export const useWalletStore = create<WalletState>(set => ({
	item: {} as WalletEntity,
	show: false,
	isEdit: false,
	update: state => set({ ...state }),
}))
