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
			cut_off_date: entity.cutOffDate,
		}
	}
}
