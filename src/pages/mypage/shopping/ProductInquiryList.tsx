import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const INQUIRIES = [
  {
    id: "1",
    product: "제주 감귤 선물세트 5kg",
    title: "배송 일정 문의드립니다",
    date: "2025.06.10",
    answered: true,
  },
  {
    id: "2",
    product: "여행용 캐리어 24인치",
    title: "색상 변경 가능한가요?",
    date: "2025.05.28",
    answered: false,
  },
];

export default function ProductInquiryList() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-center gap-2 text-sky-600">
          <MessageSquare className="h-5 w-5" />
          <span className="text-sm font-medium">나의 쇼핑</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">상품 문의</h1>
        <p className="text-sm text-slate-500">
          작성한 상품 문의 내역을 확인할 수 있습니다.
        </p>
      </header>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="divide-y divide-slate-100">
          {INQUIRIES.map((inquiry) => (
            <article key={inquiry.id} className="px-5 py-5 sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                    inquiry.answered
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {inquiry.answered ? "답변완료" : "답변대기"}
                </span>
                <span className="text-xs text-slate-400">{inquiry.date}</span>
              </div>
              <p className="mt-2 text-xs text-slate-500">{inquiry.product}</p>
              <p className="mt-1 font-medium text-slate-900">{inquiry.title}</p>
              <Button variant="ghost" size="sm" className="mt-3 h-8 px-0 text-sky-600">
                문의 상세보기
              </Button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
