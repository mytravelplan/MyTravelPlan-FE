import type {
  AvailabilityResponseDto,
  EmailAvailabilityRequestDto,
  EmailVerificationSendRequestDto,
  EmailVerificationSendResponseDto,
  EmailVerificationVerifyRequestDto,
  EmailVerificationVerifyResponseDto,
  FindPasswordAvailabilityRequestDto,
  FindUsernameRequestDto,
  PhoneNumberAvailabilityRequestDto,
  ResetPasswordRequestDto,
  SignInRequestDto,
  UsernameAvailabilityRequestDto,
  FindUsernameAvailabilityRequestDto,
  FindUsernameResponseDto,
} from "@/types/auth";
import axiosClient from "../common/axiosClient";

export const authApi = {
  // 로그인
  signIn: async (request: SignInRequestDto) => {
    await axiosClient.post("/api/auth/sign-in", request);
  },

  // 로그아웃
  signOut: async () => {
    return axiosClient.post("/api/auth/sign-out");
  },

  // 액세스 토큰 갱신
  refreshAccessToken: async () => {
    await axiosClient.post<string>("/api/auth/refresh");
  },

  // 이메일 인증 코드 전송
  sendCode: async (
    request: EmailVerificationSendRequestDto,
  ): Promise<EmailVerificationSendResponseDto> => {
    const response = await axiosClient.post(
      "/api/auth/email-verification/sendCode",
      request,
    );
    return response.data.data;
  },

  // 이메일 인증 코드 검증
  verifyCode: async (
    request: EmailVerificationVerifyRequestDto,
  ): Promise<EmailVerificationVerifyResponseDto> => {
    const response = await axiosClient.post(
      "/api/auth/email-verification/verifyCode",
      request,
    );
    return response.data.data;
  },

  // 사용자 이름 중복 체크
  usernameAvailability: async (
    request: UsernameAvailabilityRequestDto,
  ): Promise<AvailabilityResponseDto> => {
    const response = await axiosClient.post(
      "/api/auth/username/availability",
      request,
    );
    return response.data.data;
  },

  // 휴대폰번호 중복 체크
  phoneNumberAvailability: async (
    request: PhoneNumberAvailabilityRequestDto,
  ): Promise<AvailabilityResponseDto> => {
    const response = await axiosClient.post(
      "/api/auth/phone-number/availability",
      request,
    );
    return response.data.data;
  },

  // 이메일 중복 체크
  emailAvailability: async (
    request: EmailAvailabilityRequestDto,
  ): Promise<AvailabilityResponseDto> => {
    const response = await axiosClient.post(
      "/api/auth/email/availability",
      request,
    );
    return response.data.data;
  },

  // 사용자 이름 찾기 가능 여부
  findUsernameAvailability: async (
    request: FindUsernameAvailabilityRequestDto,
  ): Promise<AvailabilityResponseDto> => {
    const response = await axiosClient.post(
      "/api/auth/account-recovery/username/availability",
      request,
    );
    return response.data.data;
  },

  // 아이디 찾기
  findUsername: async (
    request: FindUsernameRequestDto,
  ): Promise<FindUsernameResponseDto> => {
    const response = await axiosClient.post(
      "/api/auth/account-recovery/username/find",
      request,
    );
    return response.data.data;
  },

  // 비밀번호 찾기 가능 여부
  findPasswordAvailability: async (
    request: FindPasswordAvailabilityRequestDto,
  ): Promise<AvailabilityResponseDto> => {
    const response = await axiosClient.post(
      "/api/auth/account-recovery/password/availability",
      request,
    );
    return response.data.data;
  },

  // 비밀번호 초기화
  resetPassword: async (request: ResetPasswordRequestDto) => {
    await axiosClient.post(
      "/api/auth/account-recovery/password/reset",
      request,
    );
  },
};
