import { authApi } from "@/api/auth/authApi";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

const inputClassName =
  "h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50";

export default function FindPassword() {
  const navigate = useNavigate();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const verificationIdRef = useRef("");

  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirm, setNewPasswordConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const [isFindPasswordAvailabilityDone, setIsFindPasswordAvailabilityDone] =
    useState(false);
  const [findPasswordAvailability, setFindPasswordAvailability] =
    useState(false);
  const [
    findPasswordAvailabilityMessage,
    setFindPasswordAvailabilityMessage,
  ] = useState("");
  const [
    findPasswordAvailabilityErrorMessage,
    setFindPasswordAvailabilityErrorMessage,
  ] = useState("");
  const [
    isFindPasswordAvailabilityLoading,
    setIsFindPasswordAvailabilityLoading,
  ] = useState(false);

  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isCodeVerified, setIsCodeVerified] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isSendCodeLoading, setIsSendCodeLoading] = useState(false);
  const [isVerifyCodeLoading, setIsVerifyCodeLoading] = useState(false);
  const [sendCodeMessage, setSendCodeMessage] = useState("");
  const [sendCodeErrorMessage, setSendCodeErrorMessage] = useState("");
  const [verifyCodeMessage, setVerifyCodeMessage] = useState("");
  const [verifyCodeErrorMessage, setVerifyCodeErrorMessage] = useState("");

  const [isResetLoading, setIsResetLoading] = useState(false);
  const [resetErrorMessage, setResetErrorMessage] = useState("");

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = (expiresInSeconds: number): void => {
    clearTimer();
    setRemainingSeconds(expiresInSeconds);
    setIsCodeSent(true);
    timerRef.current = setInterval(() => {
      setRemainingSeconds((prevTime) => {
        if (prevTime <= 1) {
          clearTimer();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  };

  const handleAvailability = async () => {
    setFindPasswordAvailabilityErrorMessage("");
    setFindPasswordAvailabilityMessage("");
    setIsFindPasswordAvailabilityDone(false);
    setIsFindPasswordAvailabilityLoading(true);
    try {
      const response = await authApi.findPasswordAvailability({
        username,
        email,
      });
      setFindPasswordAvailability(response.available);
      setFindPasswordAvailabilityMessage(
        response.available
          ? "입력하신 정보로 비밀번호를 재설정할 수 있습니다."
          : "일치하는 계정 정보를 찾을 수 없습니다.",
      );
      setIsFindPasswordAvailabilityDone(true);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setFindPasswordAvailabilityErrorMessage(
          error.response?.data?.error?.message ??
            "네트워크 오류가 발생했습니다.",
        );
      }
    } finally {
      setIsFindPasswordAvailabilityLoading(false);
    }
  };

  const handleSendCode = async () => {
    setSendCodeErrorMessage("");
    setSendCodeMessage("");
    setIsCodeSent(false);
    setIsCodeVerified(false);
    setIsSendCodeLoading(true);
    try {
      const response = await authApi.sendCode({
        purpose: "FIND_PASSWORD",
        email,
      });
      setSendCodeMessage("인증 코드가 전송되었습니다.");
      startTimer(response.expiresInSeconds);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setSendCodeErrorMessage(
          error.response?.data?.error?.message ??
            "네트워크 오류가 발생했습니다.",
        );
      }
    } finally {
      setIsSendCodeLoading(false);
    }
  };

  const handleVerifyCode = async () => {
    setVerifyCodeErrorMessage("");
    setVerifyCodeMessage("");
    setIsCodeVerified(false);
    setIsVerifyCodeLoading(true);
    try {
      const response = await authApi.verifyCode({
        purpose: "FIND_PASSWORD",
        email,
        code,
      });
      verificationIdRef.current = response.verificationId;
      setIsCodeVerified(true);
      clearTimer();
      setVerifyCodeMessage("인증 코드가 검증되었습니다.");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setVerifyCodeErrorMessage(
          error.response?.data?.error?.message ??
            "네트워크 오류가 발생했습니다.",
        );
      }
    } finally {
      setIsVerifyCodeLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setResetErrorMessage("");
    setIsResetLoading(true);
    try {
      await authApi.resetPassword({
        verificationId: verificationIdRef.current,
        username,
        email,
        newPassword,
        newPasswordConfirm,
      });
      navigate("/auth/sign-in");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setResetErrorMessage(
          error.response?.data?.error?.message ??
            "네트워크 오류가 발생했습니다.",
        );
      }
    } finally {
      setIsResetLoading(false);
    }
  };

  useEffect(() => () => clearTimer(), []);

  return (
    <main className="flex min-h-svh items-center justify-center bg-[#eef1f6] px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 space-y-1 text-center">
          <Link to="/" className="text-2xl font-bold text-sky-600">
            <span className="text-xl">✈</span> MyTravelPlan
          </Link>
          <h1 className="pt-2 text-2xl font-bold text-slate-900">
            비밀번호 찾기
          </h1>
          <p className="text-sm text-slate-500">
            가입 시 등록한 아이디, 이름, 이메일을 입력해 주세요.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="text-sm font-medium text-slate-700"
            >
              아이디
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className={inputClassName}
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-sm font-medium text-slate-700"
            >
              이름
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClassName}
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-slate-700"
            >
              이메일
            </label>
            <div className="flex gap-2">
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClassName}
              />
              <Button
                type="button"
                variant="outline"
                className="shrink-0"
                onClick={handleAvailability}
                disabled={isFindPasswordAvailabilityLoading}
              >
                {isFindPasswordAvailabilityLoading ? "확인 중..." : "본인 확인"}
              </Button>
            </div>
            {findPasswordAvailabilityErrorMessage && (
              <p className="text-sm text-red-600">
                {findPasswordAvailabilityErrorMessage}
              </p>
            )}
            {isFindPasswordAvailabilityDone &&
              findPasswordAvailabilityMessage && (
                <p
                  className={`text-sm ${findPasswordAvailability ? "text-green-600" : "text-red-600"}`}
                >
                  {findPasswordAvailabilityMessage}
                </p>
              )}
          </div>

          {isFindPasswordAvailabilityDone && findPasswordAvailability && (
            <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) =>
                    setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="인증번호 6자리"
                  className={inputClassName}
                  disabled={isCodeVerified}
                />
                <Button
                  type="button"
                  variant="outline"
                  className="shrink-0 whitespace-nowrap"
                  onClick={handleSendCode}
                  disabled={isSendCodeLoading || remainingSeconds > 0}
                >
                  {isSendCodeLoading
                    ? "발송 중..."
                    : remainingSeconds > 0
                      ? `재전송 (${formatTime(remainingSeconds)})`
                      : isCodeSent
                        ? "재전송"
                        : "인증번호 발송"}
                </Button>
              </div>
              {sendCodeErrorMessage && (
                <p className="text-sm text-red-600">{sendCodeErrorMessage}</p>
              )}
              {sendCodeMessage && (
                <p className="text-sm text-green-600">{sendCodeMessage}</p>
              )}

              <Button
                type="button"
                variant="outline"
                className="h-11 w-full"
                onClick={handleVerifyCode}
                disabled={isVerifyCodeLoading || isCodeVerified}
              >
                {isVerifyCodeLoading ? "확인 중..." : "인증번호 확인"}
              </Button>
              {verifyCodeErrorMessage && (
                <p className="text-sm text-red-600">{verifyCodeErrorMessage}</p>
              )}
              {verifyCodeMessage && (
                <p className="text-sm text-green-600">{verifyCodeMessage}</p>
              )}
            </div>
          )}

          {isCodeVerified && (
            <>
              <div className="space-y-2">
                <label
                  htmlFor="newPassword"
                  className="text-sm font-medium text-slate-700"
                >
                  새 비밀번호
                </label>
                <div className="relative">
                  <input
                    id="newPassword"
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className={`${inputClassName} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    aria-label={
                      showPassword ? "비밀번호 숨기기" : "비밀번호 보기"
                    }
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="newPasswordConfirm"
                  className="text-sm font-medium text-slate-700"
                >
                  새 비밀번호 확인
                </label>
                <div className="relative">
                  <input
                    id="newPasswordConfirm"
                    type={showPasswordConfirm ? "text" : "password"}
                    value={newPasswordConfirm}
                    onChange={(e) => setNewPasswordConfirm(e.target.value)}
                    className={`${inputClassName} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasswordConfirm((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                    aria-label={
                      showPasswordConfirm
                        ? "비밀번호 숨기기"
                        : "비밀번호 보기"
                    }
                  >
                    {showPasswordConfirm ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>
            </>
          )}

          {resetErrorMessage && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {resetErrorMessage}
            </div>
          )}

          {isCodeVerified && (
            <Button
              type="button"
              className="h-11 w-full bg-sky-600 text-sm font-semibold hover:bg-sky-700"
              onClick={handleResetPassword}
              disabled={isResetLoading}
            >
              {isResetLoading ? "변경 중..." : "비밀번호 재설정"}
            </Button>
          )}
        </div>

        <p className="mt-5 text-center text-sm text-slate-500">
          <Link
            to="/auth/sign-in"
            className="font-medium text-sky-600 hover:underline"
          >
            로그인으로 돌아가기
          </Link>
        </p>
      </section>
    </main>
  );
}
