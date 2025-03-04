import {
	Button,
	Input,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
	Select,
	SelectItem,
	Textarea,
} from "@heroui/react"
import { useCateogryStore } from "../../_states/category.state"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import CategoryService from "../../../../services/category.service"
import { CategoryEntity } from "../../../../entities/category.entity"
import { QueryKeys } from "../../../../constants/queryKeys"
import { APP_CATEGORY_STYLES } from "../../../../constants/styles"
import Icons from "../../../../components/shared/icons"

const StyleSelector = () => {
	const { update, item } = useCateogryStore(state => state)
	return (
		<Select label="Style">
			{Object.keys(APP_CATEGORY_STYLES).map(key => {
				return (
					<SelectItem
						key={key}
						onPress={() => update({ item: { ...item, color: key } })}
					>
						{key}
					</SelectItem>
				)
			})}
		</Select>
	)
}

const IconSelector = () => {
	const { update, item } = useCateogryStore(state => state)

	const GetIcon = ({ icon }: { icon: string }) => {
		if (!icon) return <Icons.Actions.Add className="size-4" />

		const IconSelected =
			Icons.CategoryIcons[icon as keyof typeof Icons.CategoryIcons]
		return <IconSelected className="size-4" />
	}

	return (
		<Select label="Icon">
			{Object.keys(Icons.CategoryIcons).map(key => {
				return (
					<SelectItem
						key={key}
						onPress={() => update({ item: { ...item, icon: key } })}
					>
						<GetIcon icon={key} />
					</SelectItem>
				)
			})}
		</Select>
	)
}

export default function CategoryModal() {
	const { show, update, item, isEdit } = useCateogryStore(state => state)
	const queryClient = useQueryClient()

	const mut = useMutation({
		mutationFn: (body: CategoryEntity) => {
			if (isEdit) return CategoryService.updateCategory(body)
			return CategoryService.createCategory(body)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [QueryKeys.CATEGORIES],
			})
			update({ show: false, item: {} as CategoryEntity })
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
				<ModalHeader>Category</ModalHeader>
				<ModalBody>
					<Input
						placeholder="Name"
						label="Name"
						value={item?.name}
						onChange={e => update({ item: { ...item, name: e.target.value } })}
					/>
					<div className="flex items-center gap-1">
						<IconSelector />
						<StyleSelector />
					</div>
					<Textarea
						placeholder="Description"
						label="Description"
						value={item?.description}
						onChange={e =>
							update({ item: { ...item, description: e.target.value } })
						}
					/>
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
