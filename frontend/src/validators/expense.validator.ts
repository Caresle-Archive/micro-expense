import z from "zod"

export const expenseSchema = z.object({
	description: z.string("Please provide a description").min(1).max(255),
	categoryId: z.coerce.number("Please provide a category").int(),
	walletId: z.coerce.number("Please provide a wallet").int(),
	amount: z.coerce.number("Please provide an amount").min(0),
	currency: z.string("Please provide a currency").min(1).max(3),
	notes: z.string("Please provide notes").min(1).max(255).optional().nullable(),
	date: z.coerce.date("Please provide a date"),
	file: z.string("Please provide a file").min(1).optional().nullable(),
	dollar_price: z.coerce.number().min(0).default(0),
})

export const expenseUpdateSchema = expenseSchema.extend({
	id: z.coerce.number().int(),
})
