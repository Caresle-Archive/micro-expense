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
	Textarea,
} from "@heroui/react"
import { useExpenseStore } from "../../_states/expense.state"
import Icons from "../../../../components/shared/icons"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { CategoryEntity } from "../../../../entities/category.entity"
import CategoryService from "../../../../services/category.service"
import { QueryKeys } from "../../../../constants/queryKeys"
import { useMemo } from "react"
import ExpenseService from "../../../../services/expenses.service"
import { ExpenseEntity } from "../../../../entities/expense.entity"

const CategorySelect = () => {
	const { update, item } = useExpenseStore(state => state)

	const QCategories = useQuery<CategoryEntity[]>({
		queryKey: [QueryKeys.CATEGORIES],
		queryFn: () => CategoryService.getCategories(),
	})

	const data = useMemo(() => QCategories?.data ?? [], [QCategories])

	return (
		<Autocomplete label={"Select a Category"}>
			{data.map(category => (
				<AutocompleteItem
					key={category?.id}
					startContent={<Icons.Actions.Add className="size-4" />}
					onPress={() =>
						update({ item: { ...item, category_id: category.id } })
					}
				>
					{category?.name}
				</AutocompleteItem>
			))}
		</Autocomplete>
	)
}

const AmountInput = () => {
	const { update, item } = useExpenseStore(state => state)

	return (
		<div className="flex items-center gap-2">
			<Input
				label="Amount"
				type="number"
				step={0.01}
				className="w-3/4"
				value={item?.amount?.toString() ?? "0"}
				onChange={e => update({ item: { ...item, amount: +e.target.value } })}
			/>
			<Autocomplete label={"Select a Currency"} className="w-1/4">
				{["USD", "MXN"].map(currency => (
					<AutocompleteItem
						key={currency}
						onPress={() => update({ item: { ...item, currency } })}
					>
						{currency}
					</AutocompleteItem>
				))}
			</Autocomplete>
		</div>
	)
}

const Form = () => {
	const { update, item } = useExpenseStore(state => state)
	return (
		<div className="flex flex-col gap-2 flex-1">
			<Input
				label="Description"
				value={item?.description ?? ""}
				onChange={e =>
					update({ item: { ...item, description: e.target.value } })
				}
			/>
			<CategorySelect />
			<Input
				label="Date"
				type="date"
				value={item?.date ?? ""}
				onChange={e => update({ item: { ...item, date: e.target.value } })}
			/>
			<AmountInput />
			<div
				className="flex-1 bg-gray-100 rounded-lg border-2 border-slate-300 border-dashed text-slate-500 flex flex-col justify-center
                items-center select-none
            "
			>
				<Icons.Misc.FileDownload className="size-12" />
				Drag and drop a file here
			</div>
			<Textarea
				label="Notes"
				value={item?.notes ?? ""}
				onChange={e => update({ item: { ...item, notes: e.target.value } })}
			/>
		</div>
	)
}

export default function ExpenseModal() {
	const { show, update, isEdit, item } = useExpenseStore(state => state)
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (data: ExpenseEntity) => {
			if (isEdit) {
				return ExpenseService.updateExpense(data)
			}

			return ExpenseService.createExpense(data)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [QueryKeys.EXPENSES],
			})
			update({ isEdit: false, item: {} as ExpenseEntity, show: false })
		},
	})

	const onSubmit = () => {
		if (!isEdit) {
			item.id = 0
		}

		mut.mutate(item)
	}

	return (
		<Modal
			isOpen={show}
			onOpenChange={isOpen => update({ show: isOpen })}
			className="max-w-[700px] min-h-[70vh]"
		>
			<ModalContent>
				<ModalHeader>{isEdit ? "Update Expense" : "Add Expense"}</ModalHeader>
				<ModalBody className="flex-1 flex flex-col">
					<Form />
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
