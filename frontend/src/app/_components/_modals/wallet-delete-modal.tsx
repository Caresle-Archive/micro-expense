import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { WalletEntity } from "../../../entities/wallet.entity"
import WalletService from "../../../services/wallet.service"
import { QueryKeys } from "../../../constants/queryKeys"
import { useWalletDeleteStore } from "../../_state/wallet-delete.state"

export default function WalletDeleteModal() {
	const { show, update, item } = useWalletDeleteStore(state => state)

	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (body: WalletEntity) => {
			if (!body.id) throw new Error("Wallet ID is required")
			return WalletService.deleteWallet(body.id)
		},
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
			size="xl"
		>
			<ModalContent>
				<ModalHeader className="dark:text-red-500">Delete Wallet</ModalHeader>
				<ModalBody>
					<p>
						Are you sure you want to delete the wallet? This action cannot be
						undone.
					</p>

					<div className="bg-slate-100 rounded-lg p-2">
						<div className="bg-white rounded-lg p-2">{item.name}</div>
					</div>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" onPress={() => update({ show: false })}>
						Cancel
					</Button>
					<Button
						variant="solid"
						color="danger"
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
