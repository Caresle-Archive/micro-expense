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
	LuHouse,
	LuWallet,
	LuWrench,
	LuLogOut,
	LuCalendarDays,
	LuCreditCard,
} from "react-icons/lu"

const Icons = {
	Actions: {
		Add: LuCirclePlus,
		Search: LuSearch,
		Edit: LuPencil,
		Delete: LuTrash2,
		Check: LuCircleCheck,
		Logout: LuLogOut,
		MenuHorizontal: LuEllipsis,
	},
	Navbar: {
		Expenses: LuReceipt,
		Home: LuHouse,
	},
	Misc: {
		Calendar: LuCalendarDays,
		Card: LuCreditCard,
		FileDownload: LuFileDown,
		Table: LuTable2,
		Image: LuFileImage,
		Expand: LuExpand,
		NoData: LuDatabaseZap,
		Wallet: LuWallet,
		Settings: LuWrench,
	},
	CategoryIcons: {
		Food: LuCroissant,
		Gym: LuDumbbell,
		Shopping: LuShoppingBag,
		Outside: LuIceCreamBowl,
	},
}

export default Icons
