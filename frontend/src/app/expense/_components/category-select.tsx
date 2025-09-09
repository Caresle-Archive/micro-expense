import { Autocomplete, AutocompleteItem } from "@heroui/react"
import { Key, useEffect, useMemo, useState } from "react"
import { QueryKeys } from "../../../constants/queryKeys"
import { useQuery } from "@tanstack/react-query"
import { CategoryEntity } from "../../../entities/category.entity"
import CategoryService from "../../../services/category.service"
import { useExpenseStore } from "../_states/expense.state"
import Icons from "../../../components/shared/icons"

export default function CategorySelect() {
	const { update, item, show, isEdit, errors } = useExpenseStore(state => state)
	const [categoryCombobox, setCategoryCombobox] = useState<Key | null>(null)
	const isInvalid = Object.keys(errors).length > 0

	const QCategories = useQuery<CategoryEntity[]>({
		queryKey: [QueryKeys.CATEGORIES],
		queryFn: async () => {
			const result = await CategoryService.getCategories()
			if (result instanceof Error) {
				throw result
			}
			return result
		},
	})

	const data = useMemo(() => QCategories?.data ?? [], [QCategories])

	useEffect(() => {
		if (show && isEdit) {
			const category = data.find(c => c.id === item?.categoryId)
			setCategoryCombobox(category?.id ?? null)
		}
	}, [show, isEdit, data, item?.categoryId])

	const GetIcon = ({ category }: { category: CategoryEntity }) => {
		if (!category?.icon) return <Icons.Actions.Add className="size-4" />

		const IconSelected =
			Icons.CategoryIcons[category?.icon as keyof typeof Icons.CategoryIcons]
		return <IconSelected className="size-4" />
	}

	return (
		<Autocomplete
			isInvalid={isInvalid && !!errors?.categoryId?.length}
			errorMessage={errors?.categoryId?.[0]}
			label={"Select a Category"}
			items={data}
			itemID="id"
			selectedKey={categoryCombobox?.toString() ?? null}
			onSelectionChange={e => {
				setCategoryCombobox(e ?? null)
				update({ item: { ...item, categoryId: e as number } })
			}}
		>
			{category => (
				<AutocompleteItem
					key={category?.id}
					className="flex items-center gap-2 dark:text-foreground-500"
					startContent={<GetIcon category={category} />}
					textValue={category?.name}
				>
					{category?.name}
				</AutocompleteItem>
			)}
		</Autocomplete>
	)
}
