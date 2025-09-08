import { ExpenseEntity } from "../entities/expense.entity"

export class ExpenseMapper {
	static toJson(entity: ExpenseEntity) {
		return {
			id: entity.id,
			description: entity.description,
			category_id: entity.category_id,
			amount: entity.amount,
			currency: entity.currency,
			notes: entity.notes,
			dollar_price: entity.dollar_price,
			date: entity.date,
			file_path: entity.filePath,
			file_url: entity.fileUrl,
			wallet_id: entity.wallet_id,
		}
	}
}
