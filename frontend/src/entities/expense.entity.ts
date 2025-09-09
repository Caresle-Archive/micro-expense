import { CategoryEntity } from "./category.entity"

export interface ExpenseEntity {
	id: number
	description: string
	categoryId: number
	category?: CategoryEntity
	amount: number
	currency: string
	notes: string
	dollar_price: number
	date: Date
	filePath?: string
	fileUrl?: string
	meta?: ExpenseMetaInfo
	walletId: number
}

export interface ExpenseMetaInfo {
	file: File
}
