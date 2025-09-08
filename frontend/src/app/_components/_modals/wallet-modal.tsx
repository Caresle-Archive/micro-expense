import {
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
} from "@heroui/react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useWalletStore } from "../../_state/wallet.state"
import { WalletEntity } from "../../../entities/wallet.entity"
import WalletService from "../../../services/wallet.service"
import { QueryKeys } from "../../../constants/queryKeys"
import {
	walletSchema,
	walletSchemaCreditValidation,
} from "../../../validators/wallet.validator"
import { toast } from "sonner"
import z from "zod"
import OptionsCheckbox from "./options-checkbox"
import LimitSection from "./limit-section"
import CreditCardSection from "./credit-card-section"

export default function WalletModal() {
	const { show, update, item, isEdit, errors } = useWalletStore(state => state)
	const isInvalid = Object.keys(errors).length > 0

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
		const valdiated = walletSchema.safeParse(item)

		if (!valdiated.success) {
			toast.error("Please check the form fields")
			const formatted = z.flattenError(valdiated.error).fieldErrors
			console.log(formatted)
			update({ errors: formatted })
			return
		}

		const validatedCredit = () => {
			if (valdiated.data.creditCard) {
				const isValid = walletSchemaCreditValidation.safeParse(item)
				if (!isValid.success) {
					toast.error("Please check the credit card fields")
					const formatted = z.flattenError(isValid.error).fieldErrors
					console.log(formatted)
					update({ errors: formatted })
					return null
				}
				return { ...isValid.data, ...valdiated.data }
			}
			return { ...valdiated.data, creditLimit: null, cutOffDate: null }
		}

		const value = validatedCredit()

		mut.mutate({ id: item.id, ...value } as WalletEntity)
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
						isInvalid={isInvalid && !!errors.name?.length}
						placeholder="Name"
						label="Name"
						value={item?.name}
						errorMessage={errors.name?.[0]}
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
