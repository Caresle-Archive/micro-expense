import {
	LuCirclePlus,
	LuCroissant,
	LuDumbbell,
	LuEllipsis,
	LuExpand,
	LuFileDown,
	LuIceCreamBowl,
	LuPencil,
	LuReceipt,
	LuSearch,
	LuShoppingBag,
	LuTable2,
	LuTrash2,
	LuDatabaseZap,
} from "react-icons/lu"

const Icons = {
	Actions: {
		Add: LuCirclePlus,
		Search: LuSearch,
		Edit: LuPencil,
		Delete: LuTrash2,
		MenuHorizontal: LuEllipsis,
	},
	Navbar: {
		Expenses: LuReceipt,
	},
	Misc: {
		FileDownload: LuFileDown,
		Table: LuTable2,
		Expand: LuExpand,
		NoData: LuDatabaseZap,
	},
	CategoryIcons: {
		Food: LuCroissant,
		Gym: LuDumbbell,
		Shopping: LuShoppingBag,
		Outside: LuIceCreamBowl,
	},
}

export default Icons
