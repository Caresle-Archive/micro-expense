export interface WalletEntity {
	id?: number
	name: string
	userId: number
	enable: boolean
	currencyId: number
	limitPerMonth: number | null
	takeForBalance: boolean
	creditCard: boolean
	cutOffDate: Date | null
}
