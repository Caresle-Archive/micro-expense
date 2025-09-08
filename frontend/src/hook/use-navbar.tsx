import { createContext, useContext, useState } from "react"

interface NavbarContextProps {
	isOpen: boolean
	toggleNavbar: () => void
}

const NavbarContext = createContext<NavbarContextProps>({
	isOpen: false,
	toggleNavbar: () => {},
})

export const useNavbar = () => {
	return useContext(NavbarContext)
}

export const NavbarProvider = ({ children }: { children: React.ReactNode }) => {
	const [isOpen, setIsOpen] = useState(false)

	const toggleNavbar = () => {
		setIsOpen(!isOpen)
	}

	const value: NavbarContextProps = {
		isOpen,
		toggleNavbar,
	}

	return <NavbarContext value={value}>{children}</NavbarContext>
}
