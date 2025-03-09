import { createContext, useContext } from "react"
import { HomeEntity } from "../../entities/home.entity"

interface IHomeContext {
	homeData: HomeEntity
}

const HomeContext = createContext<IHomeContext>({
	homeData: {} as HomeEntity,
})

export const useHome = () => useContext(HomeContext)

export const HomeProvider = ({
	children,
	homeData,
}: {
	children: React.ReactNode
	homeData: HomeEntity
}) => {
	return <HomeContext value={{ homeData }}>{children}</HomeContext>
}
