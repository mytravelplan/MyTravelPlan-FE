export interface ProductListSearchRequestDto {
  categoryId?: string;
  name: string;
  page: number;
  size: number;
}

export interface ProductListDto {
  id: string;
  name: string;
  price: number;
}

export interface ProductDto {
  id: string;
  name: string;
  price: number;
}

export interface ProductCreateRequestDto {
  name: string;
  price: number;
}

export interface ProductCreateResponseDto {
  id: string;
  name: string;
  price: number;
}

export interface ProductUpdateRequestDto {
  name: string;
  price: number;
}

export interface ProductUpdateResponseDto {
  id: string;
  name: string;
  price: number;
}
