import { Outlet } from "react-router";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <div className="min-h-[calc(100svh-12rem)] bg-[#eef1f6] px-4 py-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <header className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-sky-600 to-sky-500 px-6 py-5 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h1 className="text-xl font-bold text-white sm:text-2xl">
                  학습
                </h1>
                <p className="mt-0.5 text-sm text-sky-100">
                  덱과 카드로 나만의 학습 콘텐츠를 관리하세요
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
