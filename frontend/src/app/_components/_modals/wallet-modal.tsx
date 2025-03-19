import {
	Autocomplete,
	AutocompleteItem,
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
	Switch,
} from "@heroui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useWalletStore } from "../../_state/wallet.state"
import { WalletEntity } from "../../../entities/wallet.entity"
import WalletService from "../../../services/wallet.service"
import { QueryKeys } from "../../../constants/queryKeys"
import { CURRENCIES } from "../../../constants/currencies"
import { Key, useState } from "react"

const OptionsCheckbox = () => {
	return (
		<div className="flex items-center gap-2">
			<Switch>Enable</Switch>
			<Switch>Use for balance</Switch>
			<Switch>Credit Card</Switch>
		</div>
	)
}

const LimitSection = () => {
	const [combobox, setCombobox] = useState<Key | null>(null)

	return (
		<div className="flex items-center gap-2">
			<Input label="Limit per month" />
			<Autocomplete
				label={"Select a Currency"}
				className="w-full"
				items={CURRENCIES}
				itemID="id"
				selectedKey={combobox?.toString()}
				onSelectionChange={e => {
					setCombobox(e ?? null)
				}}
			>
				{currency => (
					<AutocompleteItem key={currency?.id}>{currency?.id}</AutocompleteItem>
				)}
			</Autocomplete>
		</div>
	)
}

const CreditCardSection = () => {
	return (
		<div className="flex items-center gap-2">
			<Input label="Credit limit" />
			<Input label="Cut off date" />
		</div>
	)
}

export default function WalletModal() {
	const { show, update, item, isEdit } = useWalletStore(state => state)

	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (body: WalletEntity) => {
			if (isEdit) return WalletService.updateWallet(body)
			return WalletService.createWallet(body)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [QueryKeys.WALLETS],
			})
			update({ show: false, item: {} as WalletEntity })
		},
	})

	const onSubmit = () => {
		if (!isEdit) item.id = 0

		mut.mutate(item)
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="dark:text-foreground-500">Wallet</ModalHeader>
				<ModalBody>
					<Input
						placeholder="Name"
						label="Name"
						value={item?.name}
						onChange={e => update({ item: { ...item, name: e.target.value } })}
					/>
					<LimitSection />
					<CreditCardSection />
					<OptionsCheckbox />
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						Cancel
					</Button>
					<Button
						variant="solid"
						color="primary"
						disabled={mut.isPending}
						onPress={onSubmit}
					>
						Confirm
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	)
}
