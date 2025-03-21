export interface WalletEntity {
	id?: number
	name: string
	userId: number
	enabled: boolean
	currencyId: number
	limitPerMonth: number | null
	takeForBalance: boolean
	creditCard: boolean
	creditLimit: number
	cutOffDate: Date | null
}
