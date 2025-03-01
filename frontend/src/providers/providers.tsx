import React from "react"
import HeroProvider from "./hero-provider"
import TanstackProvider from "./tanstack-provider"
import { Toaster } from "sonner"

export default function Providers({ children }: { children: React.ReactNode }) {
	return (
		<div>
			<HeroProvider>
				<Toaster richColors position="top-right" closeButton />

				<TanstackProvider>{children}</TanstackProvider>
			</HeroProvider>
		</div>
	)
}
