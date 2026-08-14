// 여행 생성 요청 DTO
export interface CreateTripRequestDto {
  title: string;
  startDate: string;
  endDate: string;
}

// 여행 생성 응답 DTO
export interface CreateTripResponseDto {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
}

// 여행 목록 응답 DTO
export interface TripListDto {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
}

// 여행 상세 응답 DTO
export interface TripDto {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
}

// 여행 수정 요청 DTO
export interface UpdateTripRequestDto {
  title: string;
  startDate: string;
  endDate: string;
}
