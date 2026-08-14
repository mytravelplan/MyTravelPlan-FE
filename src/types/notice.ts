export interface NoticeCategoryDto {
  id: string;
  name: string;
}

export interface NoticeAuthorDto {
  id: string;
  nickname: string;
}

export interface NoticeListSearchRequestDto {
  categoryId: string;
  title: string;
  sortOption: "createdAt,desc" | "createdAt,asc";
  page: number;
  size: number;
}

export interface NoticeCreateRequestDto {
  category: string;
  title: string;
  content: string;
}

export interface NoticeCreateResponseDto {
  id: string;
  category: NoticeCategoryDto;
  title: string;
  author: NoticeAuthorDto;
  createdAt: string;
}

export interface NoticeListDto {
  id: string;
  category: NoticeCategoryDto;
  title: string;
  content: string;
  author: NoticeAuthorDto;
  createdAt: string;
}

export interface NoticeDto {
  id: string;
  category: NoticeCategoryDto;
  title: string;
  content: string;
  author: NoticeAuthorDto;
  createdAt: string;
}

export interface NoticeUpdateRequestDto {
  category: string;
  title: string;
  content: string;
}

export interface NoticeUpdateResponseDto {
  id: string;
  category: NoticeCategoryDto;
  title: string;
  content: string;
}
