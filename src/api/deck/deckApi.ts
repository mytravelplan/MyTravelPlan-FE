import type {
  DeckCreateRequestDto,
  DeckCreateResponseDto,
  DeckDto,
  DeckListDto,
  DeckListSearchRequestDto,
  DeckUpdateRequestDto,
  DeckUpdateResponseDto,
} from "@/types/deck";
import axiosClient from "../common/axiosClient";
import type { OffsetPage } from "@/types/common";

export const deckApi = {
  // 덱 생성
  createDeck: async (
    request: DeckCreateRequestDto,
  ): Promise<DeckCreateResponseDto> => {
    const response = await axiosClient.post("/api/decks", request);
    return response.data.data;
  },

  // 덱 조회
  getDeck: async (deckId: string): Promise<DeckDto> => {
    const response = await axiosClient.get(`/api/decks/${deckId}`);
    return response.data.data;
  },

  // 덱 목록 조회
  getDeckList: async (
    request: DeckListSearchRequestDto,
  ): Promise<OffsetPage<DeckListDto>> => {
    const response = await axiosClient.get("/api/decks", { params: request });
    return response.data.data;
  },

  // 덱 수정
  updateDeck: async (
    deckId: string,
    request: DeckUpdateRequestDto,
  ): Promise<DeckUpdateResponseDto> => {
    const response = await axiosClient.put(`/api/decks/${deckId}`, request);
    return response.data.data;
  },

  // 덱 삭제
  deleteDeck: async (deckId: string): Promise<void> => {
    await axiosClient.delete(`/api/decks/${deckId}`);
  },
};
