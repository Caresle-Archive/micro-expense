import {
	LuCirclePlus,
	LuCroissant,
	LuEllipsis,
	LuFileDown,
	LuPencil,
	LuReceipt,
	LuSearch,
	LuTrash2,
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
	},
	CategoryIcons: {
		Food: LuCroissant,
	},
}

export default Icons
