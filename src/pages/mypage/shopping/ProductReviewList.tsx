import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const REVIEWS = [
  {
    id: "1",
    product: "제주 감귤 선물세트 5kg",
    rating: 5,
    content: "신선하고 달콤해서 선물용으로 아주 좋았어요!",
    date: "2025.06.08",
    likes: 12,
  },
  {
    id: "2",
    product: "방수 트레킹 백팩",
    rating: 4,
    content: "수납공간이 넉넉하고 가벼워서 만족합니다.",
    date: "2025.05.22",
    likes: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "fill-amber-400 text-amber-400" : "text-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

export default function ProductReviewList() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-center gap-2 text-sky-600">
          <Star className="h-5 w-5" />
          <span className="text-sm font-medium">나의 쇼핑</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">상품 리뷰</h1>
        <p className="text-sm text-slate-500">
          작성한 상품 리뷰를 확인하고 관리할 수 있습니다.
        </p>
      </header>

      <section className="space-y-4">
        {REVIEWS.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <p className="text-sm font-medium text-slate-900">{review.product}</p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <StarRating rating={review.rating} />
              <span className="text-xs text-slate-400">{review.date}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {review.content}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                좋아요 {review.likes}
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  수정
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-red-600 hover:text-red-700"
                >
                  삭제
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
