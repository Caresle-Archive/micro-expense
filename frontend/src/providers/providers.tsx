import React from "react"
import HeroProvider from "./hero-provider"
import TanstackProvider from "./tanstack-provider"
import { Toaster } from "sonner"
import { NavbarProvider } from "../hook/use-navbar"

export default function Providers({ children }: { children: React.ReactNode }) {
	return (
		<div>
			<NavbarProvider>
				<HeroProvider>
					<Toaster richColors position="top-right" closeButton />
					<TanstackProvider>{children}</TanstackProvider>
				</HeroProvider>
			</NavbarProvider>
		</div>
	)
}
