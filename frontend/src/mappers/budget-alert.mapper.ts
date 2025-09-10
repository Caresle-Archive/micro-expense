import { BudgetAlertEntity } from "../entities/budget-alert.entity"

export class BudgetAlertMapper {
	static toJson(entity: BudgetAlertEntity): Record<string, any> {
		return {
			id: entity.id,
			name: entity.name,
			limit_amount: entity.limitAmount,
			user_id: entity.userId,
		}
	}

	static toEntity(data: Record<string, any>): BudgetAlertEntity {
		return {
			id: data.id,
			name: data.name,
			limitAmount: data.limitAmount,
			userId: data.userId,
		}
	}
}
