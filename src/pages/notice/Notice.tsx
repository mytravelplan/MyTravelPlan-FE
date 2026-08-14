import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Loader2, Megaphone, User } from "lucide-react";
import axios from "axios";
import { noticeApi } from "@/api/notice/noticeApi";
import { Button } from "@/components/ui/button";
import type { NoticeDto } from "@/types/notice";

export default function Notice() {
  const { noticeId } = useParams<{ noticeId: string }>();
  const [notice, setNotice] = useState<NoticeDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const formatDateTime = (date: string) => {
    return date ? new Date(date).toLocaleString() : "-";
  };

  const fetchNotice = async () => {
    if (!noticeId) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await noticeApi.getNotice(noticeId);
      setNotice(response);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(
          error.response?.data?.message ?? "네트워크 오류가 발생했습니다.",
        );
      } else {
        setErrorMessage("공지를 불러오지 못했습니다.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotice();
  }, [noticeId]);

  return (
    <main className="min-h-[calc(100svh-12rem)] bg-[#eef1f6] px-4 py-8">
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <header className="space-y-4">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="gap-1.5 text-slate-600 hover:text-sky-600"
          >
            <Link to="/notices">
              <ArrowLeft className="h-4 w-4" />
              목록으로
            </Link>
          </Button>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sky-600">
              <Megaphone className="h-5 w-5" />
              <span className="text-sm font-medium">고객 지원</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">공지 상세</h1>
          </div>
        </header>

        {errorMessage ? (
          <section className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center shadow-sm">
            <p className="text-sm font-medium text-red-600">{errorMessage}</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={fetchNotice}>
                다시 시도
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link to="/notices">목록으로</Link>
              </Button>
            </div>
          </section>
        ) : isLoading ? (
          <section className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-20 shadow-sm">
            <Loader2 className="h-8 w-8 animate-spin text-sky-600" />
            <p className="text-sm text-slate-500">공지를 불러오는 중...</p>
          </section>
        ) : notice ? (
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-6 py-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700">
                  {notice.category.name}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-bold text-slate-900">
                {notice.title}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  {notice.author.nickname}
                </span>
                <span>{formatDateTime(notice.createdAt)}</span>
              </div>
            </div>

            <div className="px-6 py-6">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                {notice.content}
              </p>
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
