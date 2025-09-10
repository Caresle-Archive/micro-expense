import z from "zod"

export const budgetAlertSchema = z.object({
	name: z.string("Please enter a name").min(1).max(255),
	limitAmount: z.coerce
		.number("Please enter a valid amount")
		.min(0, "Must be at least 0"),
})
