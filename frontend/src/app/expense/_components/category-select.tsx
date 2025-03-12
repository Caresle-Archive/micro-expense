import { Autocomplete, AutocompleteItem } from "@heroui/react"
import { Key, useEffect, useMemo, useState } from "react"
import { QueryKeys } from "../../../constants/queryKeys"
import { useQuery } from "@tanstack/react-query"
import { CategoryEntity } from "../../../entities/category.entity"
import CategoryService from "../../../services/category.service"
import { useExpenseStore } from "../_states/expense.state"
import Icons from "../../../components/shared/icons"

export default function CategorySelect() {
	const { update, item, show, isEdit } = useExpenseStore(state => state)
	const [categoryCombobox, setCategoryCombobox] = useState<Key | null>(null)

	const QCategories = useQuery<CategoryEntity[]>({
		queryKey: [QueryKeys.CATEGORIES],
		queryFn: () => CategoryService.getCategories(),
	})

	const data = useMemo(() => QCategories?.data ?? [], [QCategories])

	useEffect(() => {
		if (show && isEdit) {
			const category = data.find(c => c.id === item?.category_id)
			setCategoryCombobox(category?.id ?? null)
		}
	}, [show, isEdit, data, item?.category_id])

	const GetIcon = ({ category }: { category: CategoryEntity }) => {
		if (!category?.icon) return <Icons.Actions.Add className="size-4" />

		const IconSelected =
			Icons.CategoryIcons[category?.icon as keyof typeof Icons.CategoryIcons]
		return <IconSelected className="size-4" />
	}

	return (
		<Autocomplete
			label={"Select a Category"}
			items={data}
			itemID="id"
			selectedKey={categoryCombobox?.toString()}
			onSelectionChange={e => {
				setCategoryCombobox(e ?? null)
				update({ item: { ...item, category_id: e as number } })
			}}
		>
			{category => (
				<AutocompleteItem
					key={category?.id}
					className="flex items-center gap-2 dark:text-foreground-500"
					startContent={<GetIcon category={category} />}
				>
					{category?.name}
				</AutocompleteItem>
			)}
		</Autocomplete>
	)
}
