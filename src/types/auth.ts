// 로그인 요청
export interface SignInRequestDto {
  username: string;
  password: string;
}

// 이메일 인증 목적
export type EmailVerificationPurpose =
  | "SIGNUP"
  | "FIND_LOGIN_ID"
  | "FIND_PASSWORD";

// 이메일 인증 요청
export interface EmailVerificationSendRequestDto {
  purpose: EmailVerificationPurpose;
  email: string;
}

// 이메일 인증 검증 응답
export interface EmailVerificationSendResponseDto {
  expiresInSeconds: number;
}

// 이메일 인증 검증 요청
export interface EmailVerificationVerifyRequestDto {
  purpose: EmailVerificationPurpose;
  email: string;
  code: string;
}

// 이메일 인증 검증 응답
export interface EmailVerificationVerifyResponseDto {
  verificationId: string;
}

// 아이디 중복 체크 요청
export interface UsernameAvailabilityRequestDto {
  username: string;
}

// 휴대폰번호 중복 체크 요청
export interface PhoneNumberAvailabilityRequestDto {
  phoneNumber: string;
}

// 이메일 중복 체크 요청
export interface EmailAvailabilityRequestDto {
  email: string;
}

// 중복 체크 응답
export interface AvailabilityResponseDto {
  available: boolean;
}

// 아이디 찾기 가능 여부 체크 요청
export interface FindUsernameAvailabilityRequestDto {
  name: string;
  email: string;
}

// 아이디 찾기 요청
export interface FindUsernameRequestDto {
  verificationId: string;
  name: string;
  email: string;
}

// 아이디 찾기 응답
export interface FindUsernameResponseDto {
  username: string;
}

// 비밀번호 찾기 가능 여부 체크 요청
export interface FindPasswordAvailabilityRequestDto {
  username: string;
  email: string;
}

// 비밀번호 초기화 요청
export interface ResetPasswordRequestDto {
  verificationId: string;
  username: string;
  email: string;
  newPassword: string;
  newPasswordConfirm: string;
}
