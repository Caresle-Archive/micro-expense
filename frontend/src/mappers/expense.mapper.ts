import moment from "moment"
import { ExpenseEntity } from "../entities/expense.entity"
import { CategoryMapper } from "./category.mapper"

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

	static toEntity(json: Record<string, any>): ExpenseEntity {
		return {
			id: json.id,
			description: json.description,
			categoryId: json.category_id,
			amount: json.amount,
			currency: json.currency_id,
			currencyData: json.currency ?? {},
			notes: json.notes,
			category: CategoryMapper.toEntity(json.category) ?? undefined,
			dollar_price: json.dollar_price,
			date: new Date(json.stamp),
			filePath: json.file_path,
			fileUrl: json.file_url,
			walletId: json.wallet_id,
		}
	}
}
