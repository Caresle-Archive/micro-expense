import { WalletEntity } from "../entities/wallet.entity"

export class WalletMapper {
	static toJson(entity: WalletEntity) {
		return {
			id: entity.id,
			name: entity.name,
			user_id: entity.userId,
			enabled: entity.enabled,
			take_for_balance: entity.takeForBalance,
			credit_card: entity.creditCard,
			credit_limit: entity.creditLimit,
			limit_per_month: entity.limitPerMonth,
			currency_id: entity.currencyId,
			cut_off_day: entity.cutOffDate
				? entity.cutOffDate?.getDate?.()?.toString()
				: null,
		}
	}

	static toEntity(json: Record<string, any>): WalletEntity {
		return {
			id: json.id,
			name: json.name,
			userId: json.user_id,
			enabled: Boolean(json.enabled),
			takeForBalance: json.take_for_balance,
			creditCard: Boolean(json.credit_card),
			creditLimit: json.credit_limit,
			limitPerMonth: json.limit_per_month,
			currencyId: json.currency_id,
			cutOffDate: json.cut_off_day,
		}
	}
}
