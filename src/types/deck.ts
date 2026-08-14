export interface DeckCreateRequestDto {
  name: string;
}

export interface DeckCreateResponseDto {
  id: string;
  name: string;
}

export interface DeckListSearchRequestDto {
  page: number;
  size: number;
}

export interface DeckListDto {
  id: string;
  name: string;
}

export interface DeckUpdateRequestDto {
  name: string;
}

export interface DeckUpdateResponseDto {
  id: string;
  name: string;
}

export interface DeckDto {
  id: string;
  name: string;
}
