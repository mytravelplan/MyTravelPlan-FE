export type CategoryType = "NOTICE" | "INQUIRY" | "PRODUCT";

export interface CategoryDto {
  id: string;
  name: string;
}

export interface CategoryListDto {
  id: string;
  name: string;
  children: CategoryListDto[];
}

export interface CategoryListSearchRequestDto {
  type: CategoryType;
}
