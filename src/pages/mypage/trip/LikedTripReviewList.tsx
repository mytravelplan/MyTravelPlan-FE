import { Heart, MapPin, Star } from "lucide-react";

const LIKED_REVIEWS = [
  {
    id: "1",
    author: "무지",
    place: "한라산 백록담",
    region: "제주특별자치도",
    rating: 5,
    content: "정상까지 올라가면 뿌듯하고 경치가 최고예요.",
    date: "2025.06.03",
  },
  {
    id: "2",
    author: "프로도",
    place: "전주 한옥마을",
    region: "전라북도",
    rating: 5,
    content: "비빔밥 맛집이 많고 골목 산책이 즐거웠어요.",
    date: "2025.05.12",
  },
];

export default function LikedTripReviewList() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-center gap-2 text-sky-600">
          <Heart className="h-5 w-5" />
          <span className="text-sm font-medium">나의 여행</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">좋아요한 리뷰</h1>
        <p className="text-sm text-slate-500">
          마음에 들었던 여행 장소 리뷰를 모아볼 수 있습니다.
        </p>
      </header>

      <section className="space-y-4">
        {LIKED_REVIEWS.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50">
                  <MapPin className="h-5 w-5 text-sky-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">{review.place}</p>
                  <p className="text-xs text-slate-500">
                    {review.author} · {review.region} · {review.date}
                  </p>
                </div>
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
