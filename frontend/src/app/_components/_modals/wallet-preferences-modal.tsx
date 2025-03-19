import {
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
import { WalletEntity } from "../../../entities/wallet.entity"
import WalletService from "../../../services/wallet.service"
import { QueryKeys } from "../../../constants/queryKeys"
import { useWalletPreferencesStore } from "../../_state/wallet-preferences.state"

export default function WalletPreferencesModal() {
	const { show, update, item } = useWalletPreferencesStore(state => state)
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: WalletService.updateWallet,
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [QueryKeys.WALLETS],
			})
			update({ show: false, item: {} as WalletEntity })
		},
	})

	const onSubmit = () => {
		mut.mutate(item)
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			size="4xl"
		>
			<ModalContent>
				<ModalHeader className="dark:text-foreground-500">
					Wallet preferences
				</ModalHeader>
				<ModalBody>
					<Input
						placeholder="Name"
						label="Name"
						value={item?.name}
						onChange={e => update({ item: { ...item, name: e.target.value } })}
					/>
					<Switch>enable</Switch>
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
