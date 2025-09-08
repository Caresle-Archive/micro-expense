import z from "zod"

export const walletSchema = z.object({
	name: z.string().max(255),
	enabled: z.boolean(),
	currencyId: z.coerce.number().int(),
	limitPerMonth: z.coerce.number().int(),
	takeForBalance: z.boolean(),
	creditCard: z.boolean(),
	creditLimit: z.coerce.number().int().optional().nullable(),
})

export const walletUpdateSchema = walletSchema.extend({
	id: z.coerce.number().int(),
})
