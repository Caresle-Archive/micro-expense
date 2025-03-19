import { CategoryEntity } from "./category.entity"

export interface ExpenseEntity {
	id: number
	description: string
	category_id: number
	category?: CategoryEntity
	amount: number
	currency: string
	notes: string
	dollar_price: number
	date: string
	filePath?: string
	fileUrl?: string
	meta?: ExpenseMetaInfo
	wallet_id: number
}

export interface ExpenseMetaInfo {
	file: File
}
