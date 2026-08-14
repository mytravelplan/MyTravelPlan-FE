import type {
  InquiryCreateRequestDto,
  InquiryCreateResponseDto,
  InquiryDto,
  InquiryListDto,
  InquiryListSearchRequestDto,
  InquiryUpdateRequestDto,
  InquiryUpdateResponseDto,
} from "@/types/inquiry";
import axiosClient from "../common/axiosClient";
import type { OffsetPage } from "@/types/common";

export const inquiryApi = {
  // 문의 생성
  createInquiry: async (
    request: InquiryCreateRequestDto,
  ): Promise<InquiryCreateResponseDto> => {
    const response = await axiosClient.post("/api/inquiries", request);
    return response.data.data;
  },

  // 문의 목록 조회
  getInquiryList: async (
    request: InquiryListSearchRequestDto,
  ): Promise<OffsetPage<InquiryListDto>> => {
    const response = await axiosClient.get("/api/inquiries", {
      params: request,
    });
    return response.data.data;
  },

  // 문의 상세 조회
  getInquiry: async (inquiryId: string): Promise<InquiryDto> => {
    const response = await axiosClient.get(`/api/inquiries/${inquiryId}`);
    return response.data.data;
  },

  // 문의 수정
  updateInquiry: async (
    inquiryId: string,
    request: InquiryUpdateRequestDto,
  ): Promise<InquiryUpdateResponseDto> => {
    const response = await axiosClient.put(
      `/api/inquiries/${inquiryId}`,
      request,
    );
    return response.data.data;
  },

  // 문의 삭제
  deleteInquiry: async (inquiryId: string): Promise<void> => {
    await axiosClient.delete(`/api/inquiries/${inquiryId}`);
  },
};
