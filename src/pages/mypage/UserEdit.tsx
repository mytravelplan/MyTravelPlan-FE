import { User } from "lucide-react";
import { Button } from "@/components/ui/button";

const inputClassName =
  "h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100";

export default function UserEdit() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-center gap-2 text-sky-600">
          <User className="h-5 w-5" />
          <span className="text-sm font-medium">계정</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">회원 정보 수정</h1>
        <p className="text-sm text-slate-500">
          회원 정보를 확인하고 수정할 수 있습니다.
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <form className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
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
                defaultValue="춘식이"
                className={inputClassName}
              />
            </div>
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
                defaultValue="chunsik"
                disabled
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
              <input
                id="email"
                type="email"
                defaultValue="chunsik@example.com"
                className={inputClassName}
              />
            </div>
            <div className="space-y-2">
              <label
                htmlFor="phone"
                className="text-sm font-medium text-slate-700"
              >
                휴대폰 번호
              </label>
              <input
                id="phone"
                type="tel"
                defaultValue="010-1234-5678"
                className={inputClassName}
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              비밀번호 변경
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 sm:col-span-2">
                <label
                  htmlFor="current-password"
                  className="text-sm font-medium text-slate-700"
                >
                  현재 비밀번호
                </label>
                <input
                  id="current-password"
                  type="password"
                  placeholder="현재 비밀번호 입력"
                  className={inputClassName}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="new-password"
                  className="text-sm font-medium text-slate-700"
                >
                  새 비밀번호
                </label>
                <input
                  id="new-password"
                  type="password"
                  placeholder="새 비밀번호 입력"
                  className={inputClassName}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="confirm-password"
                  className="text-sm font-medium text-slate-700"
                >
                  새 비밀번호 확인
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  placeholder="새 비밀번호 재입력"
                  className={inputClassName}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" type="button">
              취소
            </Button>
            <Button type="button" className="bg-sky-600 hover:bg-sky-700">
              저장하기
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
