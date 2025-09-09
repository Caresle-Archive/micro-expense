import { useQuery } from "@tanstack/react-query"
import { QueryKeys } from "../../../constants/queryKeys"
import WalletService from "../../../services/wallet.service"
import { Key, useEffect, useMemo, useState } from "react"
import { Autocomplete, AutocompleteItem } from "@heroui/react"
import { WalletEntity } from "../../../entities/wallet.entity"
import { useExpenseStore } from "../_states/expense.state"

export default function WalletSelector() {
	const [walletCombobox, setWalletCombobox] = useState<Key | null>(null)
	const { update, item, show, isEdit, errors } = useExpenseStore(state => state)
	const isInvalid = Object.keys(errors).length > 0
	const QWallets = useQuery<WalletEntity[]>({
		queryKey: [QueryKeys.WALLETS],
		queryFn: () => WalletService.getWallets(),
	})

	const wallets = useMemo(() => QWallets?.data ?? [], [QWallets])

	useEffect(() => {
		if (show && isEdit) {
			const wallet = wallets.find(w => w.id === item?.wallet_id)
			setWalletCombobox(wallet?.id ?? null)
		}
	}, [show, isEdit, wallets, item?.wallet_id])

	return (
		<Autocomplete
			isInvalid={isInvalid && !!errors?.wallet_id?.length}
			errorMessage={errors?.wallet_id?.[0]}
			label={"Select a wallet"}
			items={wallets}
			itemID="id"
			selectedKey={walletCombobox?.toString()}
			onSelectionChange={e => {
				setWalletCombobox(e ?? null)
				update({ item: { ...item, wallet_id: e as number } })
			}}
		>
			{wallet => (
				<AutocompleteItem
					key={wallet?.id}
					className="flex items-center gap-2 dark:text-foreground-500"
				>
					{wallet?.name}
				</AutocompleteItem>
			)}
		</Autocomplete>
	)
}
