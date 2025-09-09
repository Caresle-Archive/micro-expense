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

	static toEntity(json: Record<string, any>): CategoryEntity {
		return {
			id: json.id,
			name: json.name,
			description: json.description,
			icon: json.icon,
			color: json.color,
		}
	}
}
