import { MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const REVIEWS = [
  {
    id: "1",
    place: "성산일출봉",
    region: "제주특별자치도",
    rating: 5,
    content: "일출이 정말 아름다웠어요. 일찍 가는 걸 추천합니다!",
    date: "2025.06.09",
  },
  {
    id: "2",
    place: "북촌 한옥마을",
    region: "서울특별시",
    rating: 4,
    content: "한옥 골목이 예쁘고 사진 찍기 좋은 곳이 많아요.",
    date: "2025.05.25",
  },
];

export default function TripReviewList() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-center gap-2 text-sky-600">
          <Star className="h-5 w-5" />
          <span className="text-sm font-medium">나의 여행</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">여행 리뷰</h1>
        <p className="text-sm text-slate-500">
          작성한 여행 장소 리뷰를 확인하고 관리할 수 있습니다.
        </p>
      </header>

      <section className="space-y-4">
        {REVIEWS.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50">
                <MapPin className="h-5 w-5 text-sky-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-900">{review.place}</p>
                <p className="text-xs text-slate-500">{review.region}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <div className="flex gap-0.5">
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
                  <span className="text-xs text-slate-400">{review.date}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {review.content}
                </p>
                <div className="mt-4 flex gap-2">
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
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
