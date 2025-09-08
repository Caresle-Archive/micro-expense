import z from "zod"

export const expenseSchema = z.object({
	description: z.string().min(1).max(255),
	categoryId: z.coerce.number().int(),
	walletId: z.coerce.number().int(),
	amount: z.coerce.number().min(0),
	currency: z.string().min(1).max(3),
	notes: z.string().min(1).max(255).optional().nullable(),
	stamp: z.coerce.date(),
	file: z.string().min(1).optional().nullable(),
})

export const expenseUpdateSchema = expenseSchema.extend({
	id: z.coerce.number().int(),
})
