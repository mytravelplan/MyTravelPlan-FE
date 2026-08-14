import { Bookmark, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const SCRAPS = [
  {
    id: "1",
    name: "성산일출봉",
    region: "제주특별자치도 서귀포시",
    category: "자연",
    date: "2025.06.11",
  },
  {
    id: "2",
    name: "경복궁",
    region: "서울특별시 종로구",
    category: "문화",
    date: "2025.05.30",
  },
  {
    id: "3",
    name: "해운대 해수욕장",
    region: "부산광역시 해운대구",
    category: "해변",
    date: "2025.05.18",
  },
];

export default function TripScrapList() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <div className="flex items-center gap-2 text-sky-600">
          <Bookmark className="h-5 w-5" />
          <span className="text-sm font-medium">나의 여행</span>
        </div>
        <h1 className="text-2xl font-bold text-slate-900">스크랩한 장소</h1>
        <p className="text-sm text-slate-500">
          관심 있는 여행 장소를 모아볼 수 있습니다.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {SCRAPS.map((place) => (
          <article
            key={place.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="flex h-32 items-center justify-center bg-gradient-to-br from-sky-100 to-violet-100">
              <MapPin className="h-10 w-10 text-sky-400/60" />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex rounded-full bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700">
                    {place.category}
                  </span>
                  <h2 className="mt-2 font-semibold text-slate-900">
                    {place.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">{place.region}</p>
                </div>
                <Bookmark className="h-5 w-5 shrink-0 fill-sky-500 text-sky-500" />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-slate-400">{place.date}</span>
                <Button variant="outline" size="sm">
                  상세보기
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
