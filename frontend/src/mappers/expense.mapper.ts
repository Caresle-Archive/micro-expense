import moment from "moment"
import { ExpenseEntity } from "../entities/expense.entity"

export class ExpenseMapper {
	static toJson(entity: ExpenseEntity) {
		const stamp = moment.utc(entity.date).format("YYYY-MM-DD")

		return {
			id: entity.id,
			description: entity.description,
			category_id: entity.categoryId,
			amount: entity.amount,
			currency: entity.currency,
			notes: entity.notes,
			dollar_price: entity.dollar_price,
			stamp,
			file_path: entity.filePath,
			file_url: entity.fileUrl,
			wallet_id: entity.walletId,
		}
	}
}
