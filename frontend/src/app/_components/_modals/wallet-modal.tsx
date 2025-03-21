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
	const { item, update } = useWalletStore(state => state)

	return (
		<div className="flex items-center gap-2">
			<Switch
				isSelected={item?.enabled}
				onValueChange={e => update({ item: { ...item, enabled: e } })}
			>
				Enable
			</Switch>
			<Switch
				isSelected={item?.takeForBalance}
				onValueChange={e => update({ item: { ...item, takeForBalance: e } })}
			>
				Use for balance
			</Switch>
			<Switch
				isSelected={item?.creditCard}
				onValueChange={e => update({ item: { ...item, creditCard: e } })}
			>
				Credit Card
			</Switch>
		</div>
	)
}

const LimitSection = () => {
	const [combobox, setCombobox] = useState<Key | null>(null)
	const { item, update } = useWalletStore(state => state)

	return (
		<div className="flex items-center gap-2">
			<Input
				label="Limit per month"
				type="number"
				min={0}
				value={item?.limitPerMonth?.toString() ?? "0"}
				onChange={e =>
					update({ item: { ...item, limitPerMonth: +e.target.value } })
				}
			/>
			<Autocomplete
				label={"Select a Currency"}
				className="w-full"
				items={CURRENCIES}
				itemID="id"
				selectedKey={combobox?.toString()}
				onSelectionChange={e => {
					setCombobox(e ?? null)
					update({ item: { ...item, currencyId: e as number } })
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
	const { update, item } = useWalletStore(state => state)

	if (!item.creditCard) return <></>

	return (
		<div className="flex items-center gap-2">
			<Input
				label="Credit limit"
				type="number"
				min={0}
				value={item?.creditLimit?.toString() ?? "0"}
				onChange={e =>
					update({ item: { ...item, creditLimit: +e.target.value } })
				}
			/>
			<Input
				label="Cut off date"
				type="date"
				value={item?.cutOffDate?.toString() ?? ""}
				onChange={e => {
					console.log(e.target.value)
					// return update({ item: { ...item, cutOffDate: new Date(e.target.value) } })
				}}
			/>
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

		console.log(item)
		// mut.mutate(item)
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
					<OptionsCheckbox />
					<LimitSection />
					<CreditCardSection />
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
