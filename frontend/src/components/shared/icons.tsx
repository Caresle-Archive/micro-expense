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
	LuCircleCheck,
	LuDatabaseZap,
	LuFileImage,
} from "react-icons/lu"

const Icons = {
	Actions: {
		Add: LuCirclePlus,
		Search: LuSearch,
		Edit: LuPencil,
		Delete: LuTrash2,
		Check: LuCircleCheck,
		MenuHorizontal: LuEllipsis,
	},
	Navbar: {
		Expenses: LuReceipt,
	},
	Misc: {
		FileDownload: LuFileDown,
		Table: LuTable2,
		Image: LuFileImage,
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
