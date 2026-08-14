import axiosClient from "@/api/common/axiosClient";
import type {
  CreateTripRequestDto,
  CreateTripResponseDto,
  TripDto,
  TripListDto,
  UpdateTripRequestDto,
} from "@/types/trip";

export const tripApi = {
  // 여행 생성
  createTrip: async (
    request: CreateTripRequestDto,
  ): Promise<CreateTripResponseDto> => {
    const response = await axiosClient.post("/api/trips", request);
    return response.data.data;
  },

  // 여행 조회
  getTrip: async (tripId: string): Promise<TripDto> => {
    const response = await axiosClient.get(`/api/trips/${tripId}`);
    return response.data.data;
  },

  // 내 여행 목록 조회
  getMyTrips: async (): Promise<TripListDto[]> => {
    const response = await axiosClient.get("/api/trips/my-trips");
    return response.data.data;
  },

  // 여행 수정
  updateTrip: async (
    tripId: string,
    request: UpdateTripRequestDto,
  ): Promise<TripDto> => {
    const response = await axiosClient.put(`/api/trips/${tripId}`, request);
    return response.data.data;
  },
};
