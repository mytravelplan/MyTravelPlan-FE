import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  MessageSquare,
  User,
} from "lucide-react";
import axios from "axios";
import { inquiryApi } from "@/api/inquiry/inquiryApi";
import { Button } from "@/components/ui/button";
import type { InquiryDto } from "@/types/inquiry";

export default function Inquiry() {
  const { inquiryId } = useParams<{ inquiryId: string }>();
  const [inquiry, setInquiry] = useState<InquiryDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const formatDateTime = (date: string) => {
    return date
      ? new Date(date).toLocaleString("ko-KR", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "-";
  };

  const fetchInquiry = async () => {
    if (!inquiryId) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await inquiryApi.getInquiry(inquiryId);
      setInquiry(response);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(
          error.response?.data?.message ?? "네트워크 오류가 발생했습니다.",
        );
      } else {
        setErrorMessage("문의를 불러오지 못했습니다.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiry();
  }, [inquiryId]);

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
            <Link to="/inquiries">
              <ArrowLeft className="h-4 w-4" />
              목록으로
            </Link>
          </Button>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sky-600">
              <MessageSquare className="h-5 w-5" />
              <span className="text-sm font-medium">고객 지원</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">문의 상세</h1>
          </div>
        </header>

        {errorMessage ? (
          <section className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center shadow-sm">
            <p className="text-sm font-medium text-red-600">{errorMessage}</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={fetchInquiry}>
                다시 시도
              </Button>
              <Button variant="outline" size="sm" asChild>
                <Link to="/inquiries">목록으로</Link>
              </Button>
            </div>
          </section>
        ) : isLoading ? (
          <section className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-20 shadow-sm">
            <Loader2 className="h-8 w-8 animate-spin text-sky-600" />
            <p className="text-sm text-slate-500">문의를 불러오는 중...</p>
          </section>
        ) : inquiry ? (
          <>
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-6 py-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex rounded-full bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700">
                    {inquiry.category.name}
                  </span>
                  {inquiry.secret && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                      <Lock className="h-3 w-3" />
                      비공개
                    </span>
                  )}
                  {inquiry.answered ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      답변완료
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                      <Clock className="h-3.5 w-3.5" />
                      답변 대기중
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-xl font-bold text-slate-900">
                  {inquiry.title}
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-4 w-4" />
                    {inquiry.author.name}
                  </span>
                  <span>{formatDateTime(inquiry.createdAt)}</span>
                </div>
              </div>

              <div className="px-6 py-6">
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                  {inquiry.content}
                </p>

                {inquiry.images.length > 0 && (
                  <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {inquiry.images.map((image) => (
                      <a
                        key={image.id}
                        href={image.url}
                        target="_blank"
                        rel="noreferrer"
                        className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50"
                      >
                        <img
                          src={image.url}
                          alt="문의 첨부 이미지"
                          className="aspect-video w-full object-cover transition hover:scale-105"
                        />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {inquiry.answered && inquiry.reply ? (
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 bg-slate-50/80 px-6 py-4">
                  <h3 className="text-sm font-semibold text-slate-900">
                    관리자 답변
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span>{inquiry.reply.author.name}</span>
                    <span>{formatDateTime(inquiry.reply.createdAt)}</span>
                  </div>
                </div>
                <div className="px-6 py-6">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                    {inquiry.reply.content}
                  </p>
                </div>
              </section>
            ) : (
              <section className="rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-10 text-center shadow-sm">
                <Clock className="mx-auto h-8 w-8 text-slate-300" />
                <p className="mt-3 text-sm font-medium text-slate-600">
                  아직 답변이 등록되지 않았습니다
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  빠른 시일 내에 답변드리겠습니다.
                </p>
              </section>
            )}
          </>
        ) : null}
      </div>
    </main>
  );
}
