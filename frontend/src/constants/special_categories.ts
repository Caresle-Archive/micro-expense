export const SPECIAL_CATEGORIES = {
	ShoppingList: 2,
	Fuel: 3,
}

export enum SpecialCategoryTypes {
	ShoppingList = SPECIAL_CATEGORIES.ShoppingList,
	Fuel = SPECIAL_CATEGORIES.Fuel,
}

export const SPECIAL_CATEGORIES_LIST = [
	{
		id: 2,
		name: "ShoppingList",
		view: SpecialCategoryTypes.ShoppingList,
	},
	{
		id: 3,
		name: "Fuel",
		view: SpecialCategoryTypes.Fuel,
	},
]
