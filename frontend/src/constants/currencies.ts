import { Currency } from "../entities/currency.entity"

export const CURRENCIES: Currency[] = [
	{ id: 1, name: "Mexican Peso", symbol: "MXN", is_default: true },
	{ id: 2, name: "US Dollar", symbol: "USD", is_default: false },
]

export const DEFAULT_CURRENCY = CURRENCIES.find(c => c.is_default)
