import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { authApi } from "@/api/auth/authApi";
import axios from "axios";

const SignIn = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    try {
      await authApi.signIn({ username, password });
      navigate("/");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(error.response?.data.message);
      } else {
        setErrorMessage("네트워크 오류가 발생했습니다.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-svh items-center justify-center bg-[#eef1f6] px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 space-y-1 text-center">
          <Link to="/" className="text-2xl font-bold text-sky-600">
            <span className="text-xl">✈</span> MyTravelPlan
          </Link>
          <h1 className="pt-2 text-2xl font-bold text-slate-900">로그인</h1>
          <p className="text-sm text-slate-500">
            사용자 이름과 비밀번호를 입력해 주세요.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="text-sm font-medium text-slate-700"
            >
              사용자 이름
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoComplete="username"
              placeholder="사용자 이름을 입력하세요"
              className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-700"
            >
              비밀번호
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="비밀번호를 입력하세요"
              className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          {errorMessage && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {errorMessage}
            </div>
          )}

          <Button
            type="submit"
            className="h-11 w-full bg-sky-600 text-sm font-semibold hover:bg-sky-700"
            disabled={isLoading}
          >
            {isLoading ? "로그인 중..." : "로그인"}
          </Button>
        </form>

        <div className="mt-6">
          <div className="relative mb-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-slate-400">또는</span>
            </div>
          </div>

          <div className="space-y-3">
            <a
              href="http://localhost:8080/api/auth/oauth2/authorization/naver"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#03C75A] text-sm font-semibold text-white transition hover:bg-[#02b351]"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M16.273 12.745 7.376 0H0v24h7.727V11.255L16.624 24H24V0h-7.727v12.745Z" />
              </svg>
              네이버로 로그인
            </a>

            <a
              href="http://localhost:8080/api/auth/oauth2/authorization/google"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Google로 로그인
            </a>

            <a
              href="http://localhost:8080/api/auth/oauth2/authorization/kakao"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#FEE500] text-sm font-semibold text-[#191919] transition hover:bg-[#f5dc00]"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 3C6.48 3 2 6.58 2 11c0 2.84 1.78 5.35 4.47 6.82-.19.7-.69 2.52-.79 2.9-.12.47.17.46.36.33.15-.1 2.39-1.62 3.36-2.28.6.09 1.22.13 1.86.13 5.52 0 10-3.58 10-8S17.52 3 12 3Z" />
              </svg>
              카카오로 로그인
            </a>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-3 text-sm text-slate-500">
          <Link
            to="/auth/find-password"
            className="transition hover:text-sky-600 hover:underline"
          >
            비밀번호 찾기
          </Link>
          <span className="text-slate-300">|</span>
          <Link
            to="/auth/find-username"
            className="transition hover:text-sky-600 hover:underline"
          >
            사용자 이름 찾기
          </Link>
          <span className="text-slate-300">|</span>
          <Link
            to="/auth/sign-up"
            className="transition hover:text-sky-600 hover:underline"
          >
            회원 가입
          </Link>
        </div>
      </section>
    </main>
  );
};

export default SignIn;
