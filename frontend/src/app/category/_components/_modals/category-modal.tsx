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
import type { Selection } from "@heroui/react"
import { useEffect, useState } from "react"

const StyleSelector = () => {
	const [combobox, setCombobox] = useState<Selection>(new Set([]))
	const { update, item, show, isEdit } = useCateogryStore(state => state)

	useEffect(() => {
		if (show && isEdit) {
			setCombobox(new Set([item.color]))
		}
	}, [show, isEdit])

	return (
		<Select
			label="Style"
			selectedKeys={combobox}
			onSelectionChange={e => {
				setCombobox(e ?? null)
				update({ item: { ...item, color: e?.currentKey as string } })
			}}
		>
			{Object.keys(APP_CATEGORY_STYLES).map(key => {
				return (
					<SelectItem textValue={key} key={key}>
						{key}
					</SelectItem>
				)
			})}
		</Select>
	)
}

const IconSelector = () => {
	const [combobox, setCombobox] = useState<Selection>(new Set([]))
	const { update, item, show, isEdit } = useCateogryStore(state => state)

	const GetIcon = ({ icon }: { icon: string }) => {
		if (!icon) return <Icons.Actions.Add className="size-4" />

		const IconSelected =
			Icons.CategoryIcons[icon as keyof typeof Icons.CategoryIcons]
		return <IconSelected className="size-4" />
	}

	useEffect(() => {
		if (show && isEdit) {
			setCombobox(new Set([item.icon]))
		}
	}, [show, isEdit])

	return (
		<Select
			label="Icon"
			selectedKeys={combobox}
			onSelectionChange={e => {
				setCombobox(e ?? null)
				update({ item: { ...item, icon: e?.currentKey as string } })
			}}
		>
			{Object.keys(Icons.CategoryIcons).map(key => {
				return (
					<SelectItem key={key} textValue={key}>
						<div className="flex items-center gap-2">
							<GetIcon icon={key} />
							{key}
						</div>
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
				<ModalHeader className="dark:text-foreground-500">Category</ModalHeader>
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
