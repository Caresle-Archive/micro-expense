import { CategoryEntity } from "../entities/category.entity"

export class CategoryMapper {
	static toJson(entity: CategoryEntity) {
		return {
			id: entity.id,
			name: entity.name,
			description: entity.description,
			icon: entity.icon,
			color: entity.color,
		}
	}
}
