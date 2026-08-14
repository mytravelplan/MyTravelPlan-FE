import { create } from "zustand";

interface AuthStore {
  accessToken: string | null;
  isAuthenticated: boolean;
  setAuth: (token: string) => void;
  clearAuth: () => void;
}

const useAuthStore = create<AuthStore>((set) => ({
  accessToken: null,
  isAuthenticated: false,

  // 로그인 성공 또는 토큰 갱신 시 호출
  setAuth: (token: string) =>
    set({
      accessToken: token,
      isAuthenticated: true,
    }),

  // 로그아웃 또는 리프레시 토큰까지 만료되었을 때 호출
  clearAuth: () =>
    set({
      accessToken: null,
      isAuthenticated: false,
    }),
}));

export default useAuthStore;
