export type Role = "USER" | "SELLER";
export type Gender = "MALE" | "FEMALE";

// 사용자 생성 요청 DTO
export interface CreateUserRequestDto {
  username: string;
  password: string;
  passwordConfirm: string;
  name: string;
  phoneNumber: string;
  email: string;
  gender: Gender;
  birthDate: string;
  role: Role;
  verificationId: string;
}
