import { create } from "zustand"
import { WalletEntity } from "../../entities/wallet.entity"

interface WalletState {
	item: WalletEntity
	show: boolean
	update: (state: Partial<WalletState>) => void
}

export const useWalletPreferencesStore = create<WalletState>(set => ({
	item: {} as WalletEntity,
	show: false,
	update: state => set({ ...state }),
}))
