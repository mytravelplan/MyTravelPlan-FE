import { authApi } from "@/api/auth/authApi";
import { userApi } from "@/api/user/userApi";
import type { Gender, Role } from "@/types/user";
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

function SignUp() {
  const navigate = useNavigate();

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [code, setCode] = useState("");

  const [isUsernameAvailabilityDone, setIsUsernameAvailabilityDone] =
    useState(false);
  const [usernameAvailability, setUsernameAvailability] = useState(false);
  const [usernameAvailabilityMessage, setUsernameAvailabilityMessage] =
    useState("");

  const [
    usernameAvailabilityErrorMessage,
    setUsernameAvailabilityErrorMessage,
  ] = useState("");
  const [isUsernameAvailabilityLoading, setIsUsernameAvailabilityLoading] =
    useState(false);
  const [isEmailAvailabilityDone, setIsEmailAvailabilityDone] = useState(false);
  const [emailAvailability, setEmailAvailability] = useState(false);
  const [emailAvailabilityMessage, setEmailAvailabilityMessage] = useState("");
  const [emailAvailabilityErrorMessage, setEmailAvailabilityErrorMessage] =
    useState("");
  const [isEmailAvailabilityLoading, setIsEmailAvailabilityLoading] =
    useState(false);
  const [isPhoneNumberAvailabilityDone, setIsPhoneNumberAvailabilityDone] =
    useState(false);
  const [phoneNumberAvailability, setPhoneNumberAvailability] = useState(false);
  const [phoneNumberAvailabilityMessage, setPhoneNumberAvailabilityMessage] =
    useState("");
  const [
    phoneNumberAvailabilityErrorMessage,
    setPhoneNumberAvailabilityErrorMessage,
  ] = useState("");
  const [
    isPhoneNumberAvailabilityLoading,
    setIsPhoneNumberAvailabilityLoading,
  ] = useState(false);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isCodeVerified, setIsCodeVerified] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const verificationIdRef = useRef("");
  const [isSendCodeLoading, setIsSendCodeLoading] = useState(false);
  const [isVerifyCodeLoading, setIsVerifyCodeLoading] = useState(false);
  const [sendCodeMessage, setSendCodeMessage] = useState("");
  const [sendCodeErrorMessage, setSendCodeErrorMessage] = useState("");
  const [verifyCodeMessage, setVerifyCodeMessage] = useState("");
  const [verifyCodeErrorMessage, setVerifyCodeErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [form, setForm] = useState({
    username: "",
    password: "",
    passwordConfirm: "",
    name: "",
    nickname: "",
    phoneNumber: "",
    email: "",
    gender: "",
    birthDate: "",
    role: "",
  });

  const handleUsernameAvailability = async () => {
    setUsernameAvailabilityErrorMessage("");
    setUsernameAvailabilityMessage("");
    setIsUsernameAvailabilityDone(false);
    setIsUsernameAvailabilityLoading(true);
    try {
      const response = await authApi.usernameAvailability({
        username: form.username,
      });
      setUsernameAvailability(response.available);
      setUsernameAvailabilityMessage(
        response.available
          ? "사용 가능한 사용자 이름입니다."
          : "사용 불가능한 사용자 이름입니다.",
      );
      setIsUsernameAvailabilityDone(true);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setUsernameAvailabilityErrorMessage(
          error.response?.data?.error?.message ??
            "네트워크 오류가 발생했습니다.",
        );
      }
    } finally {
      setIsUsernameAvailabilityLoading(false);
    }
  };

  const handlePhoneNumberAvailability = async () => {
    setIsPhoneNumberAvailabilityLoading(true);
    setPhoneNumberAvailabilityErrorMessage("");
    setPhoneNumberAvailabilityMessage("");
    setIsPhoneNumberAvailabilityDone(false);
    try {
      const response = await authApi.phoneNumberAvailability({
        phoneNumber: form.phoneNumber,
      });
      setPhoneNumberAvailability(response.available);
      setPhoneNumberAvailabilityMessage(
        response.available
          ? "사용 가능한 휴대폰 번호입니다."
          : "사용 불가능한 휴대폰 번호입니다.",
      );
      setIsPhoneNumberAvailabilityDone(true);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setPhoneNumberAvailabilityErrorMessage(
          error.response?.data?.error?.message ??
            "네트워크 오류가 발생했습니다.",
        );
      }
    } finally {
      setIsPhoneNumberAvailabilityLoading(false);
    }
  };

  const handleEmailAvailability = async () => {
    setEmailAvailabilityErrorMessage("");
    setEmailAvailabilityMessage("");
    setIsEmailAvailabilityDone(false);
    setIsEmailAvailabilityLoading(true);
    try {
      const response = await authApi.emailAvailability({
        email: form.email,
      });
      setEmailAvailability(response.available);
      setEmailAvailabilityMessage(
        response.available
          ? "사용 가능한 이메일입니다."
          : "사용 불가능한 이메일입니다.",
      );
      setIsEmailAvailabilityDone(true);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setEmailAvailabilityErrorMessage(
          error.response?.data?.error?.message ??
            "네트워크 오류가 발생했습니다.",
        );
      }
    } finally {
      setIsEmailAvailabilityLoading(false);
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
        purpose: "SIGNUP",
        email: form.email,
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
        purpose: "SIGNUP",
        email: form.email,
        code: code,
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
      setRemainingSeconds((prevTime: number) => {
        if (prevTime <= 1) {
          clearTimer();

          return 0;
        }

        return prevTime - 1;
      });
    }, 1000);
  };

  const handleSignUp = async () => {
    setErrorMessage("");
    setLoading(true);
    try {
      await userApi.createUser({
        username: form.username,
        password: form.password,
        passwordConfirm: form.passwordConfirm,
        name: form.name,
        phoneNumber: form.phoneNumber,
        email: form.email,
        gender: form.gender as Gender,
        birthDate: form.birthDate,
        role: form.role as Role,
        verificationId: verificationIdRef.current,
      });
      navigate("/auth/sign-in");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(
          error.response?.data?.error?.message ??
            "네트워크 오류가 발생했습니다.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => () => clearTimer(), []);

  return (
    <main className="flex min-h-svh items-center justify-center bg-[#eef1f6] px-4 py-10">
      <section className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 space-y-1 text-center">
          <Link to="/" className="text-2xl font-bold text-sky-600">
            <span className="text-xl">✈</span> MyTravelPlan
          </Link>
          <h1 className="pt-2 text-2xl font-bold text-slate-900">회원 가입</h1>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="text-sm font-medium text-slate-700"
            >
              사용자 이름
            </label>
            <div className="flex gap-2">
              <input
                id="username"
                type="text"
                value={form.username}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, username: e.target.value }))
                }
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <Button
                type="button"
                variant="outline"
                className="shrink-0"
                onClick={handleUsernameAvailability}
                disabled={isUsernameAvailabilityLoading}
              >
                {isUsernameAvailabilityLoading ? "확인 중..." : "중복 확인"}
              </Button>
            </div>
            {usernameAvailabilityErrorMessage && (
              <p className="text-sm text-red-600">
                {usernameAvailabilityErrorMessage}
              </p>
            )}
            {isUsernameAvailabilityDone && usernameAvailabilityMessage && (
              <p
                className={`text-sm ${usernameAvailability ? "text-green-600" : "text-red-600"}`}
              >
                {usernameAvailabilityMessage}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-700"
            >
              비밀번호
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, password: e.target.value }))
                }
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                aria-label={showPassword ? "비밀번호 숨기기" : "비밀번호 보기"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="passwordConfirm"
              className="text-sm font-medium text-slate-700"
            >
              비밀번호 확인
            </label>
            <div className="relative">
              <input
                id="passwordConfirm"
                type={showPasswordConfirm ? "text" : "password"}
                value={form.passwordConfirm}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    passwordConfirm: e.target.value,
                  }))
                }
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowPasswordConfirm((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
                aria-label={
                  showPasswordConfirm ? "비밀번호 숨기기" : "비밀번호 보기"
                }
              >
                {showPasswordConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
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
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="phoneNumber"
              className="text-sm font-medium text-slate-700"
            >
              휴대폰
            </label>
            <div className="flex gap-2">
              <input
                id="phoneNumber"
                type="text"
                value={form.phoneNumber}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, phoneNumber: e.target.value }))
                }
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <Button
                type="button"
                variant="outline"
                className="shrink-0"
                onClick={handlePhoneNumberAvailability}
                disabled={isPhoneNumberAvailabilityLoading}
              >
                {isPhoneNumberAvailabilityLoading ? "확인 중..." : "중복 확인"}
              </Button>
            </div>
            {phoneNumberAvailabilityErrorMessage && (
              <p className="text-sm text-red-600">
                {phoneNumberAvailabilityErrorMessage}
              </p>
            )}
            {isPhoneNumberAvailabilityDone &&
              phoneNumberAvailabilityMessage && (
                <p
                  className={`text-sm ${phoneNumberAvailability ? "text-green-600" : "text-red-600"}`}
                >
                  {phoneNumberAvailabilityMessage}
                </p>
              )}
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
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <Button
                type="button"
                variant="outline"
                className="shrink-0"
                onClick={handleEmailAvailability}
                disabled={isEmailAvailabilityLoading}
              >
                {isEmailAvailabilityLoading ? "확인 중..." : "중복 확인"}
              </Button>
            </div>
            {emailAvailabilityErrorMessage && (
              <p className="text-sm text-red-600">
                {emailAvailabilityErrorMessage}
              </p>
            )}
            {isEmailAvailabilityDone && emailAvailabilityMessage && (
              <p
                className={`text-sm ${emailAvailability ? "text-green-600" : "text-red-600"}`}
              >
                {emailAvailabilityMessage}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor="gender"
              className="text-sm font-medium text-slate-700"
            >
              성별
            </label>
            <select
              id="gender"
              value={form.gender}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, gender: e.target.value }))
              }
              className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">성별 선택</option>
              <option value="MALE">남성</option>
              <option value="FEMALE">여성</option>
            </select>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="birth"
              className="text-sm font-medium text-slate-700"
            >
              생년월일
            </label>
            <input
              id="birth"
              type="date"
              value={form.birthDate}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, birthDate: e.target.value }))
              }
              className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          {isEmailAvailabilityDone && emailAvailability && (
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
                  className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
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

          <div className="space-y-2">
            <label
              htmlFor="role"
              className="text-sm font-medium text-slate-700"
            >
              회원 유형
            </label>
            <select
              id="role"
              value={form.role}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  role: e.target.value as Role,
                }))
              }
              className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">회원 유형 선택</option>
              <option value="USER">사용자</option>
              <option value="SELLER">판매자</option>
            </select>
          </div>

          {errorMessage && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
              {errorMessage}
            </div>
          )}

          <Button
            type="button"
            className="h-11 w-full bg-sky-600 text-sm font-semibold hover:bg-sky-700"
            onClick={handleSignUp}
            disabled={loading}
          >
            {loading ? "가입 중..." : "회원 가입"}
          </Button>
        </div>

        <p className="mt-5 text-center text-sm text-slate-500">
          이미 계정이 있으신가요?{" "}
          <Link
            to="/auth/sign-in"
            className="font-medium text-sky-600 hover:underline"
          >
            로그인
          </Link>
        </p>
      </section>
    </main>
  );
}

export default SignUp;
