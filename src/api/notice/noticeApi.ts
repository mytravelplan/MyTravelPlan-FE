import type { OffsetPage } from "@/types/common";
import axiosClient from "../common/axiosClient";
import type {
  NoticeCreateRequestDto,
  NoticeCreateResponseDto,
  NoticeListSearchRequestDto,
  NoticeListDto,
  NoticeDto,
  NoticeUpdateResponseDto,
  NoticeUpdateRequestDto,
} from "@/types/notice";

export const noticeApi = {
  // 공지 생성
  createNotice: async (
    request: NoticeCreateRequestDto,
  ): Promise<NoticeCreateResponseDto> => {
    const response = await axiosClient.post("/api/notices", request);
    return response.data.data;
  },

  // 공지 목록 조회
  getNoticeList: async (
    request: NoticeListSearchRequestDto,
  ): Promise<OffsetPage<NoticeListDto>> => {
    const response = await axiosClient.get("/api/notices", { params: request });
    return response.data.data;
  },

  // 공지 상세 조회
  getNotice: async (noticeId: string): Promise<NoticeDto> => {
    const response = await axiosClient.get(`/api/notices/${noticeId}`);
    return response.data.data;
  },

  // 공지 수정
  updateNotice: async (
    noticeId: string,
    request: NoticeUpdateRequestDto,
  ): Promise<NoticeUpdateResponseDto> => {
    const response = await axiosClient.put(`/api/notices/${noticeId}`, request);
    return response.data.data;
  },

  // 공지 삭제
  deleteNotice: async (noticeId: string): Promise<void> => {
    await axiosClient.delete(`/api/notices/${noticeId}`);
  },
};
