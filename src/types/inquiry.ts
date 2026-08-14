export interface InquiryCategoryDto {
  id: string;
  name: string;
}

export interface InquiryAuthorDto {
  id: string;
  username: string;
  name: string;
}

export interface InquiryReplyAuthorDto {
  id: string;
  username: string;
  name: string;
}

export interface InquiryReplyDto {
  id: string;
  content: string;
  author: InquiryReplyAuthorDto;
  createdAt: string;
}

export interface InquiryImageDto {
  id: string;
  url: string;
}

export interface InquiryListSearchRequestDto {
  categoryId: string;
  title: string;
  isPrivate: boolean;
  sortOption: "createdAt,desc" | "createdAt,asc";
  mineOnly: boolean;
  page: number;
  size: number;
}

// 문의 생성 요청 DTO
export interface InquiryCreateRequestDto {
  category: string;
  title: string;
  content: string;
  isPrivate: boolean;
  imageUrls: string[];
}

// 문의 생성 응답 DTO
export interface InquiryCreateResponseDto {
  id: string;
  category: InquiryCategoryDto;
  title: string;
  author: InquiryAuthorDto;
  answered: boolean;
  secret: boolean;
  createdAt: string;
}

// 문의 목록 응답 DTO
export interface InquiryListDto {
  id: string;
  category: InquiryCategoryDto;
  title: string;
  author: InquiryAuthorDto;
  answered: boolean;
  secret: boolean;
  createdAt: string;
}

// 문의 상세 응답 DTO
export interface InquiryDto {
  id: string;
  category: InquiryCategoryDto;
  title: string;
  content: string;
  author: InquiryAuthorDto;
  answered: boolean;
  secret: boolean;
  createdAt: string;
  reply: InquiryReplyDto;
  images: InquiryImageDto[];
}

// 문의 수정 요청 DTO
export interface InquiryUpdateRequestDto {
  category: string;
  title: string;
  content: string;
  isPrivate: boolean;
  retainImageUrls: string[];
}

// 문의 수정 응답 DTO
export interface InquiryUpdateResponseDto {
  id: string;
  category: InquiryCategoryDto;
  title: string;
  content: string;
  author: InquiryAuthorDto;
  answered: boolean;
  secret: boolean;
  createdAt: string;
  reply: InquiryReplyDto;
  images: InquiryImageDto[];
}
