import z from "zod"

export const categorySchema = z.object({
	name: z.string().min(1).max(255),
	description: z.string().min(1).max(255),
	icon: z.string().min(1).max(20),
	color: z.string().min(1).max(10),
})

export const categoryUpdateSchema = categorySchema.extend({
	id: z.coerce.number().int(),
})
