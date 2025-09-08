import z from "zod"

export const walletSchema = z.object({
	name: z.string().max(255),
	enabled: z.boolean().default(true),
	currencyId: z.coerce.number("please select a currency").int(),
	limitPerMonth: z.coerce.number().int().default(0),
	takeForBalance: z.boolean().default(true),
	creditCard: z.boolean().default(false),
	creditLimit: z.coerce.number().int().optional().nullable(),
	cutOffDate: z.nullable(z.date()).optional(),
})

export const walletUpdateSchema = walletSchema.extend({
	id: z.coerce.number().int(),
})
