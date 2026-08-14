import { Heart, Star } from "lucide-react";

const LIKED_REVIEWS = [
  {
    id: "1",
    author: "라이언",
    product: "캠핑용 접이식 의자",
    rating: 5,
    content: "가격 대비 품질이 훌륭하고 접었을 때 부피가 작아요.",
    date: "2025.06.05",
  },
  {
    id: "2",
    author: "어피치",
    product: "휴대용 보조배터리 20000mAh",
    rating: 4,
    content: "충전 속도가 빠르고 여행 때 유용했습니다.",
    date: "2025.05.15",
  },
];

export default function LikedProductReviewList() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-center gap-2 text-sky-600">
          <Heart className="h-5 w-5" />
          <span className="text-sm font-medium">나의 쇼핑</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">좋아요한 리뷰</h1>
        <p className="text-sm text-slate-500">
          마음에 들었던 상품 리뷰를 모아볼 수 있습니다.
        </p>
      </header>

      <section className="space-y-4">
        {LIKED_REVIEWS.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  {review.product}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {review.author} · {review.date}
                </p>
              </div>
              <Heart className="h-5 w-5 shrink-0 fill-rose-400 text-rose-400" />
            </div>
            <div className="mt-3 flex gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < review.rating
                      ? "fill-amber-400 text-amber-400"
                      : "text-slate-200"
                  }`}
                />
              ))}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {review.content}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
